<!-- header:start -->
<p align="center"><img src=".github/assets/banner-en.png" alt="UNI: Your home server answers in Telegram" width="100%"></p>

<p align="center">
<a href="https://github.com/vkardin/uni-homebot/releases/latest"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-uni-homebot-download-en.svg" height="46" alt="Download"></a>
<a href="https://vkardin.github.io/uni-homebot/"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-uni-homebot-site-en.svg" height="46" alt="Website"></a>
</p>

<p align="center">Linux, Raspberry Pi, Docker · free · MIT<br>
<b>English</b> · <a href="README.ru.md">Русский</a> · <a href="README.uk.md">Українська</a></p>
<!-- header:end -->

**UNI** shows and runs your home server right in Telegram: apps, monitoring, news and repairs, in the chat and in a Mini App. Like Homarr, but inside Telegram, and everyone has their own bot on their own server.

<p align="center">
<img src="docs/assets/screen-home.webp" width="23%" alt="Home">
<img src="docs/assets/screen-sections.webp" width="23%" alt="Sections">
<img src="docs/assets/screen-server.webp" width="23%" alt="Server">
<img src="docs/assets/screen-settings.webp" width="23%" alt="Settings">
</p>

## Install

Run this on your server:

```bash
curl -fsSL https://raw.githubusercontent.com/vkardin/uni-homebot/main/deploy/get.sh | sudo bash
```

The script asks only for the bot token. The owner is whoever first sends the bot `/start CODE`: the code appears in the server log. For Docker, unpack the [latest release](https://github.com/vkardin/uni-homebot/releases/latest) and run `sudo bash homebot/deploy/install.sh --docker`. To update, tap the button under the bot's message about a new version or run `sudo uni-update` on the server.

For English set `LANGUAGE=en` in `.env` or pick it in the panel (More → Settings). Menus, commands and the main panel screens are translated, the rest is still Russian.

## Features

- **App board.** Jellyfin, Radarr, Sonarr, qBittorrent, AdGuard and your own links in one grid.
- **Connecting from the chat.** The bot finds the containers, gets the keys and checks the connection by itself. The catalogue installs new apps in one tap.
- **Modules.** Any part can be turned off without losing its settings.
- **Self-repair.** Failed tasks restart by themselves, a typo in `.env` does not bring the bot down, and `/doctor` has a repair button.
- **Server repairs by PIN.** Restarting services and the bot, rebooting. Off by default, and every action is logged.
- **News, retold.** Up to five new stories an hour, summarised by a local Ollama model, never repeated.
- **Notification centre,** reading mode, quiet hours, and guests with rights per section.
- **Mini App** in the light and dark Telegram theme: whatever the chat can do, the panel can too.

## Guide

Everything in detail, from a manual install to every section of the bot, is in [docs/GUIDE.md](docs/GUIDE.md) (in Russian):

| Section | About |
| --- | --- |
| [Installing on a server](docs/GUIDE.md#установка-на-сервер) | Script, Docker, by hand |
| [Updating](docs/GUIDE.md#обновление-одной-командой) | One command or from the chat |
| [Features](docs/GUIDE.md#возможности) | Every section and command |
| [Web panel](docs/GUIDE.md#-веб-панель-40) | HTTPS through Tailscale, links to apps |
| [Finances](docs/GUIDE.md#-финансы-actual-budget) | Actual Budget |
| [Security](docs/GUIDE.md#безопасность) | Access, rights, secrets |
| [Extending](docs/GUIDE.md#как-расширять) | Your own sections and services |

## Contributing

How to suggest a fix or a translation is in [CONTRIBUTING.md](CONTRIBUTING.md), the plans are in [ROADMAP.md](ROADMAP.md).

## Feedback and support

- Bugs and ideas: [GitHub Issues](https://github.com/vkardin/uni-homebot/issues)
- The program is free. If it helps you, you can support it on [Ko-fi](https://ko-fi.com/vkardin) or [Donatello](https://donatello.to/vkardin). A star here helps too.

## License

[MIT](LICENSE) © vkardin

<!-- project-family:start -->
## More programs

<p><a href="https://vkardin.github.io/video-glow/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-glow-en.svg" alt="Video Glow: Soft light around the video, in the colours of the picture"></a><a href="https://vkardin.github.io/leveler/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-leveler-en.svg" alt="Leveler: You hear the dialogue, explosions don’t blast"></a><a href="https://vkardin.github.io/snapt/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-snapt-en.svg" alt="Snapt: A screenshot in one key, arrows right on top"></a><a href="https://vkardin.github.io/video-drift/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-drift-en.svg" alt="Video Drift: Video in a small window above everything else"></a><a href="https://vkardin.github.io/koly/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-koly-en.svg" alt="Коли Є: When the power goes off, and when it is back"></a><a href="https://vkardin.github.io/porih/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-porih-en.svg" alt="Поріг: A courier’s route right to the door, with the intercom code"></a><a href="https://vkardin.github.io/blackoutmode/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-blackoutmode-en.svg" alt="BlackoutMode: Your laptop lasts until the power is back"></a><a href="https://vkardin.github.io/tukk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-tukk-en.svg" alt="Tukk: Shake the phone, the flashlight is on"></a><a href="https://vkardin.github.io/klokko/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-klokko-en.svg" alt="Klokko: A calm clock while your phone charges"></a></p>

<p align="center"><a href="https://vkardin.github.io/">All programs</a> · <a href="https://github.com/vkardin">github.com/vkardin</a></p>
<!-- project-family:end -->
