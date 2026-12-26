<!-- header:start -->
<p align="center"><img src=".github/assets/banner-uk.png" alt="UNI: Домашній сервер відповідає в Telegram" width="100%"></p>

<p align="center">
<a href="https://github.com/vkardin/uni-homebot/releases/latest"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-uni-homebot-download-uk.svg" height="46" alt="Завантажити"></a>
<a href="https://vkardin.github.io/uni-homebot/uk/"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-uni-homebot-site-uk.svg" height="46" alt="Сайт"></a>
</p>

<p align="center">Linux, Raspberry Pi, Docker · безкоштовно · MIT<br>
<a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <b>Українська</b></p>
<!-- header:end -->

**UNI** показує й веде ваш домашній сервер просто в Telegram: застосунки, моніторинг, новини та ремонт, у чаті й у мінізастосунку. У кожного свій бот на своєму сервері.

<p align="center">
<img src="docs/assets/screen-home.webp" width="23%" alt="Головна">
<img src="docs/assets/screen-sections.webp" width="23%" alt="Розділи">
<img src="docs/assets/screen-server.webp" width="23%" alt="Сервер">
<img src="docs/assets/screen-settings.webp" width="23%" alt="Налаштування">
</p>

## Встановлення

Виконайте на сервері:

```bash
curl -fsSL https://raw.githubusercontent.com/vkardin/uni-homebot/main/deploy/get.sh | sudo bash
```

Скрипт запитає лише токен бота. Власником стане той, хто першим надішле боту `/start КОД`: код з’явиться в журналі сервера. Для Docker розпакуйте [останній реліз](https://github.com/vkardin/uni-homebot/releases/latest) і запустіть `sudo bash homebot/deploy/install.sh --docker`. Оновлення: кнопка під повідомленням бота про нову версію або `sudo uni-update` на сервері.

Щоб увімкнути українську, поставте `LANGUAGE=uk` в `.env` або виберіть її в налаштуваннях панелі. Перекладено меню, команди й головні екрани панелі, решта поки російською.

## Можливості

- **Дошка застосунків.** Jellyfin, Radarr, Sonarr, qBittorrent, AdGuard і ваші посилання однією сіткою.
- **Підключення з чату.** Бот сам знаходить контейнери, дістає ключі й перевіряє зв’язок. Каталог встановлює нові застосунки одним дотиком.
- **Модулі.** Будь-яку частину можна вимкнути, не втративши налаштувань.
- **Самовідновлення.** Задачі, що впали, перезапускаються самі, помилка в `.env` не кладе бота, у `/doctor` є кнопка ремонту.
- **Ремонт сервера за PIN.** Перезапуск служб і бота, перезавантаження. Спочатку вимкнено, кожна дія записується в журнал.
- **Новини з переказом.** До п’яти нових за годину, переказує локальна модель Ollama, без повторів.
- **Центр сповіщень,** режим читання, тихі години, гості з правами за розділами.
- **Мінізастосунок** у світлій і темній темі Telegram: усе, що є в чаті, є й у панелі.

## Посібник

Усе докладно, від ручного встановлення до кожного розділу бота, у [docs/GUIDE.md](docs/GUIDE.md) (російською):

| Розділ | Про що |
| --- | --- |
| [Встановлення на сервер](docs/GUIDE.md#установка-на-сервер) | Скрипт, Docker, вручну |
| [Оновлення](docs/GUIDE.md#обновление-одной-командой) | Однією командою або з чату |
| [Можливості](docs/GUIDE.md#возможности) | Усі розділи й команди |
| [Вебпанель](docs/GUIDE.md#-веб-панель-40) | HTTPS через Tailscale, посилання на застосунки |
| [Фінанси](docs/GUIDE.md#-финансы-actual-budget) | Actual Budget |
| [Безпека](docs/GUIDE.md#безопасность) | Доступ, права, секрети |
| [Як розширювати](docs/GUIDE.md#как-расширять) | Власні розділи й сервіси |

## Долучитися

Як запропонувати виправлення чи переклад, написано в [CONTRIBUTING.md](CONTRIBUTING.md), плани в [ROADMAP.md](ROADMAP.md).

## Зворотний зв’язок і підтримка

- Помилки та ідеї: [GitHub Issues](https://github.com/vkardin/uni-homebot/issues)
- Програма безкоштовна. Якщо вона вам допомагає, її можна підтримати на [Ko-fi](https://ko-fi.com/vkardin) або [Donatello](https://donatello.to/vkardin). Зірка тут теж допомагає.

## Ліцензія

[MIT](LICENSE) © vkardin

<!-- project-family:start -->
## Інші програми

<p><a href="https://vkardin.github.io/video-glow/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-glow-uk.svg" alt="Video Glow: М’яке світло навколо відео в колір кадру"></a><a href="https://vkardin.github.io/leveler/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-leveler-uk.svg" alt="Leveler: Діалоги чути, вибухи не глушать"></a><a href="https://vkardin.github.io/snapt/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-snapt-uk.svg" alt="Snapt: Скриншот однією клавішею, стрілки одразу поверх"></a><a href="https://vkardin.github.io/video-drift/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-drift-uk.svg" alt="Video Drift: Відео у віконці поверх усього іншого"></a><a href="https://vkardin.github.io/koly/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-koly-uk.svg" alt="Коли Є: Коли вимкнуть і коли ввімкнуть світло"></a><a href="https://vkardin.github.io/porih/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-porih-uk.svg" alt="Поріг: Маршрут кур’єра до самих дверей, з кодом домофона"></a><a href="https://vkardin.github.io/blackoutmode/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-blackoutmode-uk.svg" alt="BlackoutMode: Ноутбук доживає до кінця відключення"></a><a href="https://vkardin.github.io/tukk/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-tukk-uk.svg" alt="Tukk: Струснув телефон, засвітився ліхтарик"></a><a href="https://vkardin.github.io/klokko/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-klokko-uk.svg" alt="Klokko: Спокійний годинник, поки телефон заряджається"></a></p>

<p align="center"><a href="https://vkardin.github.io/uk/">Усі програми</a> · <a href="https://github.com/vkardin">github.com/vkardin</a></p>
<!-- project-family:end -->
