"""Приложения, которые убрали с сервера, а настройки от них остались.

Такое приложение бот не опрашивает и не пишет, что оно не отвечает. «Убрано» — только если совпало всё:
адрес на этом же сервере, порт закрыт, контейнера нет даже среди остановленных и похожей службы systemd тоже нет.
Любое сомнение (Docker не ответил, адрес на другой машине) — считаем, что приложение на месте.
"""

from __future__ import annotations

import asyncio
import ipaddress
import logging
import socket
from collections.abc import Iterable
from contextlib import suppress
from typing import Any
from urllib.parse import urlsplit

from homebot.config import Settings
from homebot.services.apps import Apps
from homebot.services.apps_http import AppError
from homebot.services.tiles import CONNECTOR_BY_SERVICE, CONNECTORS, Connector
from homebot.utils.proc import run_command

log = logging.getLogger(__name__)

CONNECT_TIMEOUT = 3


def is_local(host: str | None) -> bool:
    """Адрес этого же сервера: localhost, 127.x или один из адресов его сетевых карт."""
    if not host:
        return False
    if host == "localhost":
        return True
    try:
        address = ipaddress.ip_address(host)
    except ValueError:
        return False
    if address.is_loopback:
        return True
    # Занять порт можно только на своём адресе. Список сетевых карт службе недоступен (RestrictAddressFamilies).
    try:
        with socket.socket(socket.AF_INET6 if address.version == 6 else socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.bind((host, 0))
    except OSError:
        return False
    return True


async def refused(host: str, port: int) -> bool:
    """Порт закрыт. Таймаут и прочие ошибки сети — не доказательство."""
    try:
        _, writer = await asyncio.wait_for(asyncio.open_connection(host, port), CONNECT_TIMEOUT)
    except ConnectionRefusedError:
        return True
    except (OSError, TimeoutError):
        return False
    writer.close()
    with suppress(OSError):
        await writer.wait_closed()
    return False


def has_container(raw: Any, connector: Connector) -> bool:
    """Есть ли контейнер приложения в любом состоянии: остановленный — это поломка, а не «убрано»."""
    for item in raw if isinstance(raw, list) else []:
        if isinstance(item, dict):
            text = " ".join([str(item.get("Image", "")), *(str(n) for n in item.get("Names") or [])]).lower()
            if any(pattern in text for pattern in connector.images):
                return True
    return False


async def _systemd_units() -> str | None:
    result = await run_command("systemctl", "list-unit-files", "--no-legend", "--no-pager")
    return result.stdout.lower() if result.ok else None


async def removed(apps: Apps, settings: Settings, services: Iterable[str]) -> set[str]:
    """Какие из подключённых приложений убраны с сервера."""
    if apps.docker is None or settings.homebot_in_container:  # из контейнера 127.0.0.1 — это он сам
        return set()
    suspects: list[Connector] = []
    for name in services:
        connector = CONNECTOR_BY_SERVICE.get(name)
        if connector is None or not connector.images or getattr(apps, name, None) is None:
            continue
        try:
            url = urlsplit(getattr(settings, connector.url_field))
            host, port = url.hostname, url.port or (443 if url.scheme == "https" else 80)
        except ValueError:
            continue
        if host and is_local(host) and await refused(host, port):
            suspects.append(connector)
    if not suspects:
        return set()
    try:
        raw = await apps.docker.containers_raw()
    except AppError as exc:
        log.info("Cannot tell removed apps from stopped ones: %s", exc)
        return set()
    if not isinstance(raw, list):
        return set()
    suspects = [c for c in suspects if not has_container(raw, c)]
    units = await _systemd_units() if suspects else None
    if units is None:
        return set()
    return {c.service for c in suspects if not any(pattern in units for pattern in c.images)}


async def drop_removed(apps: Apps, settings: Settings) -> set[str]:
    """При запуске: убранные приложения не подключаем. Настройки остаются, после возвращения хватит перезапуска."""
    try:
        gone = await removed(apps, settings, [c.service for c in CONNECTORS])
    except Exception:  # проверка — удобство, запуску она мешать не должна
        log.exception("Cannot check for removed apps")
        return set()
    for name in gone:
        setattr(apps, name, None)
    if gone:
        log.info("Removed from the server, not connected: %s", ", ".join(sorted(gone)))
    return gone
