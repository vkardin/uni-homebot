"""🔄 Автообновление: бот сам ставит новый релиз. По умолчанию выключено.

Ставит тот же root-обновлятор, что и кнопка «Установить»: копия данных, тесты новой версии, замена кода, а если бот
не поднялся — возврат на прежнюю. Версию, которую уже пробовали, второй раз сами не ставим. Если в релизе изменились
системные файлы, обновлятор их не примет: тогда бот просит выполнить `sudo uni-update`.
"""

from __future__ import annotations

import asyncio
import logging
from typing import Any

from homebot.config import Settings
from homebot.services import backup as backup_svc
from homebot.services import releases, selfupdate, signing

log = logging.getLogger(__name__)

KEY_ENABLED = "update.auto"
KEY_TRIED = "update.auto_tried"  # версия, которую уже пробовали поставить
KEY_SEEN = "update.auto_seen"  # {"version", "at"}: когда впервые увидели релиз
NIGHT = range(3, 6)  # ставим ночью, когда ботом не пользуются
MAX_WAIT = 24 * 3600  # ночью сервер был выключен — через сутки ставим в любое время


def enabled(store: Any) -> bool:
    return store.get(KEY_ENABLED) is True


async def set_enabled(store: Any, on: bool) -> None:
    await store.set(KEY_ENABLED, bool(on))
    if on:
        await store.set(KEY_TRIED, "")


def unavailable(settings: Settings) -> str:
    """Почему автообновление здесь не работает; пусто — работает."""
    if settings.homebot_in_container:
        return "в Docker обновляется образ, а не бот"
    if settings.update_channel == "off":
        return "проверка версий выключена: UPDATE_CHANNEL=off в .env"
    if not selfupdate.updater_installed():
        return "обновлятор не установлен: один раз выполните на сервере sudo uni-update"
    return ""


async def due(store: Any, version: str, *, hour: int, now: float) -> bool:
    """Пора ли ставить: ночью сразу, а если ночь пропустили — через сутки."""
    seen = store.get(KEY_SEEN)
    if not isinstance(seen, dict) or seen.get("version") != version:
        seen = {"version": version, "at": int(now)}
        await store.set(KEY_SEEN, seen)
    return hour in NIGHT or now - float(seen.get("at") or 0) >= MAX_WAIT


async def fetch_archive(http: Any, rel: releases.Release, settings: Settings) -> selfupdate.ArchiveInfo:
    """Скачать релиз (и подпись) туда, откуда его возьмёт обновлятор, и проверить архив."""
    target = selfupdate.archive_path(settings.state_dir)
    target.parent.mkdir(parents=True, exist_ok=True)
    signing.sig_path(target).unlink(missing_ok=True)
    await releases.download(http, rel.url, target)
    if rel.sig_url:
        await releases.download(http, rel.sig_url, signing.sig_path(target))
    return await asyncio.to_thread(selfupdate.inspect_archive, target)


async def start_install(settings: Settings, store: Any, db: Any, info: selfupdate.ArchiveInfo) -> None:
    """Копия данных и заявка обновлятору. Копия не вышла — обновление всё равно идёт: откат кода есть."""
    try:
        await backup_svc.run_backup(settings.state_dir, db, store, keep=settings.backup_keep + 1, extra=[], tz=settings.tz)
    except backup_svc.BackupError as exc:
        log.warning("Backup before update failed: %s", exc)
    selfupdate.write_request(settings.state_dir, "install", info)


async def install(http: Any, rel: releases.Release, settings: Settings, store: Any, db: Any) -> str:
    """Поставить релиз без вопросов. Пусто — обновлятор запущен, иначе причина, почему сам не могу."""
    if selfupdate.request_pending(settings.state_dir):
        return "другое обновление уже идёт"
    info = await fetch_archive(http, rel, settings)
    if info.version != rel.version:
        return "в архиве другая версия"
    if info.system_changed:
        return "изменились системные файлы, нужна команда на сервере: sudo uni-update"
    sign = signing.status(selfupdate.archive_path(settings.state_dir), info.sha256)
    if sign == signing.BAD or (settings.update_require_signature and sign != signing.SIGNED):
        return "подпись автора не подтверждена"
    await start_install(settings, store, db, info)
    return ""
