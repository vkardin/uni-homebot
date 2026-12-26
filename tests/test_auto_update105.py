"""10.5: автообновление и команда uni-update."""

import asyncio
import time
from types import SimpleNamespace
from zoneinfo import ZoneInfo

import pytest

from homebot.jobs import release_watch
from homebot.services import auto_update, releases, selfupdate
from homebot.services.selfupdate import ArchiveInfo


class Store(dict):
    async def set(self, key, value):
        self[key] = value


class Bot:
    def __init__(self):
        self.sent, self.markups = [], []

    async def send_message(self, chat, text, reply_markup=None):
        self.sent.append(text)
        self.markups.append(reply_markup)


REL = releases.Release("99.0.0", "https://x/a.tar.gz", "", "https://x/r", False)


@pytest.fixture
def world(monkeypatch, tmp_path):
    info = SimpleNamespace(value=ArchiveInfo("99.0.0", "a" * 64, 1, 1))
    started = []

    async def fetch(http, repo):
        return [REL]

    async def archive(http, rel, settings):
        return info.value

    async def start(settings, store, db, got):
        started.append(got.version)

    monkeypatch.setattr(releases, "fetch", fetch)
    monkeypatch.setattr(auto_update, "fetch_archive", archive)
    monkeypatch.setattr(auto_update, "start_install", start)
    monkeypatch.setattr(selfupdate, "updater_installed", lambda: True)
    monkeypatch.setattr(auto_update, "NIGHT", range(24))  # «сейчас ночь»
    settings = SimpleNamespace(
        tz=ZoneInfo("UTC"), state_dir=tmp_path, update_channel="stable", homebot_in_container=False, update_require_signature=False
    )
    store, bot = Store(), Bot()
    job = release_watch.ReleaseWatchJob(
        bot=bot, admin_id=1, store=store, http=None, repo="a/b", channel="stable", settings=settings, db=None
    )
    return SimpleNamespace(job=job, store=store, bot=bot, started=started, info=info, settings=settings)


def tick(world):
    return asyncio.run(world.job.tick())


def test_off_by_default_only_offers(world):
    tick(world)
    assert world.started == [] and len(world.bot.sent) == 1
    assert any("обновляться самому" in b.text for row in world.bot.markups[0].inline_keyboard for b in row)


def test_installs_once_and_quietly(world):
    asyncio.run(auto_update.set_enabled(world.store, True))
    tick(world)
    tick(world)  # не поднялась и откатилась: второй раз ту же версию не ставим
    assert world.started == ["99.0.0"] and world.bot.sent == []


def test_waits_for_night_but_not_longer_than_a_day(world, monkeypatch):
    monkeypatch.setattr(auto_update, "NIGHT", range(0))
    asyncio.run(auto_update.set_enabled(world.store, True))
    tick(world)
    assert world.started == [] and world.bot.sent == []
    world.store[auto_update.KEY_SEEN]["at"] = time.time() - auto_update.MAX_WAIT - 1
    tick(world)
    assert world.started == ["99.0.0"]


def test_system_files_ask_for_the_command(world):
    world.info.value = ArchiveInfo("99.0.0", "a" * 64, 1, 1, system_changed=("homebot.service",))
    asyncio.run(auto_update.set_enabled(world.store, True))
    tick(world)
    tick(world)
    assert world.started == [] and len(world.bot.sent) == 1 and "sudo uni-update" in world.bot.sent[0]


def test_reason_is_told_even_if_release_was_announced(world):
    tick(world)
    world.info.value = ArchiveInfo("99.0.0", "a" * 64, 1, 1, system_changed=("homebot.service",))
    asyncio.run(auto_update.set_enabled(world.store, True))
    tick(world)
    assert len(world.bot.sent) == 2 and "Сам не поставил" in world.bot.sent[1]


def test_loop_notices_the_switch_within_an_hour(world, monkeypatch):
    ticks, naps = [], []

    async def fake_tick():
        ticks.append(len(naps))

    async def nap(sec):
        naps.append(sec)
        if len(naps) == 4:
            await auto_update.set_enabled(world.store, True)
        if len(naps) == 6:
            raise asyncio.CancelledError

    monkeypatch.setattr(world.job, "tick", fake_tick)
    monkeypatch.setattr(release_watch.asyncio, "sleep", nap)
    with pytest.raises(asyncio.CancelledError):
        asyncio.run(world.job.run())
    assert ticks == [1, 4, 5]  # первая проверка, затем тишина; включили — проверяет каждый час


def test_bad_signature_is_never_installed(world):
    world.settings.update_require_signature = True
    asyncio.run(auto_update.set_enabled(world.store, True))
    tick(world)
    assert world.started == [] and "подпись" in world.bot.sent[0]


def test_unavailable_reasons(world, monkeypatch):
    assert auto_update.unavailable(world.settings) == ""
    world.settings.update_channel = "off"
    assert "UPDATE_CHANNEL" in auto_update.unavailable(world.settings)
    world.settings.update_channel = "stable"
    monkeypatch.setattr(selfupdate, "updater_installed", lambda: False)
    assert "uni-update" in auto_update.unavailable(world.settings)


def test_start_install_writes_the_request(tmp_path, monkeypatch):
    async def backup(*args, **kw):
        raise auto_update.backup_svc.BackupError("нет места")

    monkeypatch.setattr(auto_update.backup_svc, "run_backup", backup)
    settings = SimpleNamespace(state_dir=tmp_path, backup_keep=3, tz=ZoneInfo("UTC"))
    asyncio.run(auto_update.start_install(settings, Store(), None, ArchiveInfo("99.0.0", "b" * 64, 1, 1)))
    assert selfupdate.request_pending(tmp_path)  # копия не вышла, но обновление идёт


def test_first_prune_does_not_depend_on_uptime(tmp_path, monkeypatch):
    """На сервере, который работает дольше суток, первая чистка новостей съедала только что записанное."""
    from datetime import UTC, datetime

    from homebot.services import news

    cutoffs = []

    class Db:
        async def prune_news(self, before):
            cutoffs.append(before)
            return 0

    for uptime in (5.0, 9 * 86400.0):
        monkeypatch.setattr(news.time, "monotonic", lambda up=uptime: up)
        moment = datetime(2020, 1, 31, tzinfo=UTC)
        asyncio.run(news.NewsService(None, Db(), None)._maybe_prune(moment))  # type: ignore[arg-type]
    assert cutoffs == [int(datetime(2020, 1, 1, tzinfo=UTC).timestamp())] * 2


def test_rollback_offers_only_the_recent_version(tmp_path):
    (tmp_path / "homebot").mkdir()

    def offered(previous, current="10.5.2"):
        (tmp_path / "homebot" / "__init__.py").write_text(f'__version__ = "{previous}"\n')
        return selfupdate.rollback_version(current, tmp_path)

    assert offered("10.5.1") == "10.5.1" and offered("9.3.0") == "9.3.0"
    assert offered("2.0.0") is None  # забытая копия
    assert offered("10.5.2") is None and offered("10.6.0") is None  # уже откатились
    assert selfupdate.rollback_version("10.5.2", tmp_path / "none") is None


def test_rollback_stops_auto_update_from_returning(world, monkeypatch):
    from homebot import __version__
    from homebot.handlers import update

    async def nothing(*args, **kw):
        return None

    monkeypatch.setattr(selfupdate, "rollback_version", lambda current: "10.5.1")
    monkeypatch.setattr(update, "edit_or_send", nothing)
    monkeypatch.setattr(update, "_spawn_watchdog", lambda *a: None)
    call = SimpleNamespace(answer=nothing)
    data = SimpleNamespace(go=1, ts=int(time.time()))
    asyncio.run(update.cb_rollback(call, data, world.bot, world.settings, world.store))
    assert world.store[auto_update.KEY_TRIED] == __version__ and selfupdate.request_pending(world.settings.state_dir)
