"""🆕 Раз в сутки смотрит релизы на GitHub: сообщает о новой версии с кнопкой «Скачать» или, если включено, ставит сам."""

from __future__ import annotations

import asyncio
import logging
import time
from datetime import datetime
from typing import Any

from aiogram import Bot
from aiogram.exceptions import TelegramAPIError
from aiogram.types import InlineKeyboardButton, InlineKeyboardMarkup

from homebot import __version__
from homebot.config import Settings
from homebot.services import auto_update, releases
from homebot.ui.callbacks import UpdateAction, UpdateCb
from homebot.ui.update_texts import esc

log = logging.getLogger(__name__)
KEY_NOTIFIED = "releases.notified"
STEP = 3600  # раз в час смотрим, не пора ли: с автообновлением — каждый час, без него — раз в `interval`


class ReleaseWatchJob:
    def __init__(self, *, bot: Bot, admin_id: int, store: Any, http: Any, repo: str, channel: str, interval: int = 86400,
                 settings: Settings | None = None, db: Any = None) -> None:  # fmt: skip
        self._bot, self._admin_id, self._store, self._http = bot, admin_id, store, http
        self._repo, self._channel, self._interval = repo, channel, interval
        self._settings, self._db = settings, db

    @property
    def _auto(self) -> bool:
        return self._settings is not None and auto_update.enabled(self._store) and not auto_update.unavailable(self._settings)

    async def tick(self) -> releases.Release | None:
        rel = releases.newest(await releases.fetch(self._http, self._repo), __version__, self._channel)
        if rel is None:
            return None
        reason = ""
        if self._auto and self._store.get(auto_update.KEY_TRIED) != rel.version:
            assert self._settings is not None
            if not await auto_update.due(self._store, rel.version, hour=datetime.now(self._settings.tz).hour, now=time.time()):
                return None  # подождём ночи
            reason = await auto_update.install(self._http, rel, self._settings, self._store, self._db)
            await self._store.set(auto_update.KEY_TRIED, rel.version)
            if not reason:
                await self._store.set(KEY_NOTIFIED, rel.version)
                log.info("Auto-update to %s started", rel.version)
                return rel  # итог пришлёт уже новая версия
            log.info("Auto-update to %s is not possible: %s", rel.version, reason)
        if not reason and self._store.get(KEY_NOTIFIED) == rel.version:
            return None
        beta = " (тестовая)" if rel.prerelease else ""
        text = f"🆕 Вышла <b>UNI {esc(rel.version)}</b>{beta}. Сейчас стоит {esc(__version__)}."
        if reason:
            text += f"\nСам не поставил: {esc(reason)}."
        text += "\n🔏 Есть подпись автора." if rel.sig_url else ""
        markup = InlineKeyboardMarkup(
            inline_keyboard=[
                [
                    InlineKeyboardButton(
                        text="⬇️ Скачать и проверить", callback_data=UpdateCb(action=UpdateAction.FETCH, sig=rel.version).pack()
                    )
                ]
            ]
            + (
                [
                    [
                        InlineKeyboardButton(
                            text="🔄 Дальше обновляться самому", callback_data=UpdateCb(action=UpdateAction.AUTO, go=1).pack()
                        )
                    ]
                ]
                if self._settings is not None and not self._auto and not auto_update.unavailable(self._settings)
                else []
            )
            + ([[InlineKeyboardButton(text="Что нового", url=rel.page)]] if rel.page.startswith("https://") else [])
        )
        await self._bot.send_message(self._admin_id, text, reply_markup=markup)
        await self._store.set(KEY_NOTIFIED, rel.version)
        return rel

    async def run(self) -> None:
        await asyncio.sleep(120)  # после запуска не мешаем остальному
        last = -float("inf")
        while True:
            if not self._auto and time.monotonic() - last < self._interval:
                await asyncio.sleep(STEP)
                continue
            last = time.monotonic()
            try:
                await self.tick()
            except (TelegramAPIError, OSError, ValueError) as exc:
                log.info("Release check failed: %s", exc)
            except Exception as exc:  # aiohttp.ClientError и прочее сетевое
                log.info("Release check failed: %s", exc)
            await asyncio.sleep(STEP)
