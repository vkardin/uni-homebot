"""10.3: экономные новости и приложения, которые убрали с сервера."""

import asyncio
import json
import socket
import tempfile
from datetime import UTC, datetime
from pathlib import Path
from types import SimpleNamespace

from homebot.jobs.apps_watch import DockerWatchJob
from homebot.jobs.sites_watch import ERROR_AFTER, SitesWatchJob
from homebot.services import presence
from homebot.services.apps import Apps
from homebot.services.apps_http import AppError
from homebot.services.docker_api import parse_containers
from homebot.services.feeds import NewsItem
from homebot.services.news import Candidate, NewsService, same_story, select
from homebot.services.prefs import NewsPrefs
from homebot.services.state import StateStore

NOW = datetime(2026, 12, 26, 9, tzinfo=UTC)
RU = "Подробное описание новости от самого издания, которого вполне хватает, чтобы понять суть."


def _c(title, summary="", feed="f", key=None):
    return Candidate(NewsItem(title, "https://x.test/1", NOW, summary, key or title), feed, feed)


class Asker:
    def __init__(self, fail=False):
        self.fail, self.calls = fail, []

    async def ask(self, system, text, *, model=None, schema=None):
        self.calls.append((system, text, schema))
        if schema is None:
            return "1. Заголовок переведён отдельно"
        title, summary = ("Still English title", "Still English summary") if self.fail else ("Русский заголовок", "Одно предложение.")
        return json.dumps({"items": [{"n": 1, "title": title, "summary": summary}]})


def _retell(asker, picked, **kw):
    return asyncio.run(NewsService(None, None, asker).retell(picked, NewsPrefs(fetch_articles=False, **kw)))  # type: ignore[arg-type]


def test_light_mode_asks_model_only_for_foreign_news():
    picked = [_c("В Кривом Роге открыли новый парк", RU), _c("NASA launches a new probe", "word " * 300), _c("Новость без описания")]
    asker = Asker()
    stories = _retell(asker, picked)
    assert len(asker.calls) == 2  # чужой язык и пустое описание; готовая новость — без модели
    assert max(len(text) for _, text, _ in asker.calls) < 750
    assert stories[0].text == RU and not stories[0].retold
    assert stories[1].title == "Русский заголовок" and stories[1].retold

    full = Asker()
    _retell(full, picked, light=False)
    assert len(full.calls) == 4  # заголовки пачкой и пересказ каждой


def test_light_mode_translates_title_when_retelling_failed():
    asker = Asker(fail=True)
    stories = _retell(asker, [_c("NASA launches a new probe", "")])
    assert stories[0].title == "Заголовок переведён отдельно" and not stories[0].retold
    assert len(asker.calls) == 2  # без повторной попытки пересказа


def test_same_story_from_different_feeds_comes_once():
    a, b = "Sony announces PlayStation showcase for January", "Sony announces a PlayStation showcase in January"
    assert same_story(a, b)
    assert not same_story("Apple shows new iPhone 17 camera", "Apple shows new iPhone 18 camera")
    assert not same_story("Weekly deals", "Weekly deals")  # слишком мало слов, чтобы судить
    assert len(select([_c(a, feed="one"), _c(b, feed="two")], 5, now=NOW)) == 1
    assert len(select([_c(a, feed="one"), _c(b, feed="one")], 5, now=NOW)) == 2  # внутри одной ленты не трогаем


# ------------------------------------------------------------- убранные приложения
class Docker:
    def __init__(self, raw):
        self.raw = raw

    async def containers_raw(self):
        if self.raw is None:
            raise AppError("нет связи")
        return self.raw

    async def containers(self):
        return parse_containers(self.raw)


def _removed(monkeypatch, raw, *, url="http://127.0.0.1:5000", closed=True, units="ssh.service enabled"):
    async def refused(host, port):
        return closed

    async def unit_files():
        return units

    monkeypatch.setattr(presence, "refused", refused)
    monkeypatch.setattr(presence, "_systemd_units", unit_files)
    apps = Apps(docker=Docker(raw), sites=object())  # type: ignore[arg-type]
    settings = SimpleNamespace(changedetection_url=url, homebot_in_container=False)
    gone = asyncio.run(presence.drop_removed(apps, settings))  # type: ignore[arg-type]
    assert (apps.sites is None) == bool(gone)
    return gone


def test_removed_only_when_everything_agrees(monkeypatch):
    other = [{"Names": ["/adguard"], "Image": "adguard/adguardhome", "State": "running"}]
    stopped = [{"Names": ["/cd"], "Image": "ghcr.io/dgtlmoon/changedetection.io", "State": "exited"}]
    assert _removed(monkeypatch, other) == {"sites"}
    assert not _removed(monkeypatch, stopped)  # остановлен — это поломка, о ней сообщаем
    assert not _removed(monkeypatch, None)  # Docker не ответил
    assert not _removed(monkeypatch, other, closed=False)
    assert not _removed(monkeypatch, other, url="http://192.0.2.7:5000")  # другая машина
    assert not _removed(monkeypatch, other, units="changedetection.service enabled")  # стоит без Docker
    assert not _removed(monkeypatch, other, units=None)


def test_refused_and_local():
    async def scenario():
        server = await asyncio.start_server(lambda r, w: w.close(), "127.0.0.1", 0)
        port = server.sockets[0].getsockname()[1]
        assert not await presence.refused("127.0.0.1", port)
        server.close()
        await server.wait_closed()
        assert await presence.refused("127.0.0.1", port)

    asyncio.run(scenario())
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as probe:
        probe.connect(("192.0.2.7", 9))  # пакетов не шлёт, только выбирает свой адрес
        assert presence.is_local(probe.getsockname()[0])
    assert presence.is_local("localhost") and presence.is_local("127.0.0.1")
    assert not presence.is_local("192.0.2.7") and not presence.is_local("nas.local") and not presence.is_local(None)


class Bot:
    def __init__(self):
        self.sent = []

    async def send_message(self, chat_id, text, **kw):
        self.sent.append(text)
        return SimpleNamespace(message_id=len(self.sent))


class Sites:
    down = True

    async def brief(self):
        if self.down:
            raise AppError("сервис недоступен")
        return []


def test_sites_silent_when_removed_but_honest_when_broken():
    async def run(gone):
        async def is_removed():
            return gone

        with tempfile.TemporaryDirectory() as tmp:
            bot, sites = Bot(), Sites()
            store = StateStore(Path(tmp) / "s.json")
            job = SitesWatchJob(bot=bot, admin_id=1, service=sites, store=store, is_removed=is_removed)  # type: ignore[arg-type]
            for _ in range(ERROR_AFTER + 3):
                await job.tick()
            sites.down = False
            await job.tick()
            return len(bot.sent)

    assert asyncio.run(run(True)) == 0
    assert asyncio.run(run(False)) == 2  # пропал и вернулся


def test_deleted_container_is_forgotten_not_recovered():
    async def scenario():
        with tempfile.TemporaryDirectory() as tmp:
            bot, store = Bot(), StateStore(Path(tmp) / "s.json")
            await store.set(DockerWatchJob.KEY, {"radarr": "остановлен", "adguard": "остановлен"})
            docker = Docker([{"Names": ["/adguard"], "Image": "a", "State": "running", "Status": "Up 1 hour"}])
            await DockerWatchJob(bot=bot, admin_id=1, docker=docker, store=store, ignore=set()).tick()  # type: ignore[arg-type]
            assert len(bot.sent) == 1 and "adguard" in bot.sent[0] and "radarr" not in bot.sent[0]
            assert store.get(DockerWatchJob.KEY) == {}

    asyncio.run(scenario())


def test_install_button_starts_the_install():
    """Кнопка «Установить» должна вести в cb_go: декоратор однажды достался соседней функции, и кнопка молчала."""
    from aiogram.types import CallbackQuery

    from homebot.handlers import update
    from homebot.ui.callbacks import UpdateAction, UpdateCb

    async def handler_for(action):
        call = CallbackQuery.model_construct(id="1", data=UpdateCb(action=action, sig="abc", ts=1).pack())
        for item in update.router.callback_query.handlers:
            if all([await f.call(call) for f in item.filters or []]):
                return item.callback.__name__
        return None

    assert asyncio.run(handler_for(UpdateAction.GO)) == "cb_go"
    assert asyncio.run(handler_for(UpdateAction.FETCH)) == "cb_fetch"


def test_same_version_with_edited_service_is_not_called_an_update():
    from homebot.services.selfupdate import ArchiveInfo
    from homebot.ui.update_texts import render_archive

    info = ArchiveInfo("1.2.0", "a" * 64, 1000, 10, system_changed=("homebot.service",))
    same, newer = render_archive(info, "1.2.0"), render_archive(info, "1.1.0")
    assert "Ставить ничего не нужно" in same and "отличаются от релизных" in same and "В этой версии изменились" not in same
    assert "от ваших системные файлы" in newer and "sudo uni-update" in newer
