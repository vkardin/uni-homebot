<!-- header:start -->
<p align="center"><img src=".github/assets/banner-ru.png" alt="UNI: Домашний сервер отвечает в Telegram" width="100%"></p>

<p align="center">
<a href="https://github.com/vkardin/uni-homebot/releases/latest"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-uni-homebot-download-ru.svg" height="46" alt="Скачать"></a>
<a href="https://vkardin.github.io/uni-homebot/ru/"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-uni-homebot-site-ru.svg" height="46" alt="Сайт"></a>
</p>

<p align="center">Linux, Raspberry Pi, Docker · бесплатно · MIT<br>
<a href="README.md">English</a> · <b>Русский</b> · <a href="README.uk.md">Українська</a></p>
<!-- header:end -->

**UNI** показывает и ведёт ваш домашний сервер прямо в Telegram: приложения, мониторинг, новости и ремонт, в чате и в мини-приложении. У каждого свой бот на своём сервере.

<p align="center">
<img src="docs/assets/screen-home.webp" width="23%" alt="Главная">
<img src="docs/assets/screen-sections.webp" width="23%" alt="Разделы">
<img src="docs/assets/screen-server.webp" width="23%" alt="Сервер">
<img src="docs/assets/screen-settings.webp" width="23%" alt="Настройки">
</p>

## Установка

Выполните на сервере:

```bash
curl -fsSL https://raw.githubusercontent.com/vkardin/uni-homebot/main/deploy/get.sh | sudo bash
```

Скрипт спросит только токен бота. Владельцем станет тот, кто первым отправит боту `/start КОД`: код появится в журнале сервера. Для Docker распакуйте [последний релиз](https://github.com/vkardin/uni-homebot/releases/latest) и запустите `sudo bash homebot/deploy/install.sh --docker`. Обновление: кнопка под сообщением бота о новой версии или `sudo uni-update` на сервере.

## Возможности

- **Доска приложений.** Jellyfin, Radarr, Sonarr, qBittorrent, AdGuard и ваши ссылки одной сеткой.
- **Подключение из чата.** Бот сам находит контейнеры, достаёт ключи и проверяет связь. Каталог ставит новые приложения в один тап.
- **Модули.** Любую часть можно выключить, не потеряв настройки.
- **Самовосстановление.** Упавшие задачи перезапускаются сами, опечатка в `.env` не роняет бота, в `/doctor` есть кнопка «Починить».
- **Ремонт сервера по PIN.** Перезапуск служб и бота, перезагрузка. Выключен по умолчанию, у каждого действия есть журнал.
- **Новости с пересказом.** До пяти новых за час, пересказывает локальная модель Ollama, без повторов.
- **Центр уведомлений,** режим чтения, тихие часы, гости с правами по разделам.
- **Мини-приложение** в светлой и тёмной теме Telegram: всё, что есть в чате, есть и в панели.

## Руководство

Всё подробно, от ручной установки до каждого раздела бота, в [docs/GUIDE.md](docs/GUIDE.md):

| Раздел | О чём |
| --- | --- |
| [Установка на сервер](docs/GUIDE.md#установка-на-сервер) | Скрипт, Docker, вручную |
| [Обновление](docs/GUIDE.md#обновление-одной-командой) | Одной командой или из чата |
| [Возможности](docs/GUIDE.md#возможности) | Все разделы и команды |
| [Веб-панель](docs/GUIDE.md#-веб-панель-40) | HTTPS через Tailscale, ссылки на приложения |
| [Финансы](docs/GUIDE.md#-финансы-actual-budget) | Actual Budget |
| [Безопасность](docs/GUIDE.md#безопасность) | Доступ, права, секреты |
| [Как расширять](docs/GUIDE.md#как-расширять) | Свои разделы и сервисы |

## Участие

Как предложить исправление или перевод, написано в [CONTRIBUTING.md](CONTRIBUTING.md), планы в [ROADMAP.md](ROADMAP.md).

## Обратная связь и поддержка

- Ошибки и идеи: [GitHub Issues](https://github.com/vkardin/uni-homebot/issues)
- Программа бесплатная. Если она вам помогает, её можно поддержать на [Ko-fi](https://ko-fi.com/vkardin) или [Donatello](https://donatello.to/vkardin). Звезда здесь тоже помогает.

## Лицензия

[MIT](LICENSE) © vkardin

<!-- project-family:start -->
## Другие программы

<p><a href="https://vkardin.github.io/video-glow/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-glow-ru.svg" alt="Video Glow: Мягкий свет вокруг видео в цвет кадра"></a><a href="https://vkardin.github.io/leveler/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-leveler-ru.svg" alt="Leveler: Диалоги слышно, взрывы не оглушают"></a><a href="https://vkardin.github.io/snapt/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-snapt-ru.svg" alt="Snapt: Скриншот одной клавишей, стрелки сразу поверх"></a><a href="https://vkardin.github.io/video-drift/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-drift-ru.svg" alt="Video Drift: Видео в окошке поверх всего остального"></a><a href="https://vkardin.github.io/koly/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-koly-ru.svg" alt="Коли Є: Когда выключат и когда включат свет"></a><a href="https://vkardin.github.io/porih/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-porih-ru.svg" alt="Поріг: Маршрут курьера до самой двери, с кодом домофона"></a><a href="https://vkardin.github.io/blackoutmode/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-blackoutmode-ru.svg" alt="BlackoutMode: Ноутбук доживает до конца отключения"></a><a href="https://vkardin.github.io/tukk/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-tukk-ru.svg" alt="Tukk: Встряхнул телефон, загорелся фонарик"></a><a href="https://vkardin.github.io/klokko/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-klokko-ru.svg" alt="Klokko: Спокойные часы, пока телефон заряжается"></a></p>

<p align="center"><a href="https://vkardin.github.io/ru/">Все программы</a> · <a href="https://github.com/vkardin">github.com/vkardin</a></p>
<!-- project-family:end -->
