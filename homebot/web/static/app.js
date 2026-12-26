/* UNI — веб-панель (Telegram Mini App). Без сборки и зависимостей; всё содержимое вставляется как текст (textContent). */
"use strict";
const tg = window.Telegram && window.Telegram.WebApp;
function paint() {
  const light = tg && tg.initData ? tg.colorScheme === "light" : matchMedia("(prefers-color-scheme: light)").matches;
  document.documentElement.dataset.scheme = light ? "light" : "dark";
  const bg = light ? "#f4f7ff" : "#14234f";
  if (tg) try { tg.setHeaderColor(bg); tg.setBackgroundColor(bg); if (tg.setBottomBarColor) tg.setBottomBarColor(bg); } catch (e) {}
}
paint();
if (tg) { tg.ready(); tg.expand(); tg.onEvent && tg.onEvent("themeChanged", paint); }

// ---------------------------------------------------------------- утилиты
// null/false/undefined никогда не должны превращаться в текст «null» на странице (так было у пустых блоков)
for (const m of ["append", "prepend", "replaceChildren"]) {
  const orig = Element.prototype[m];
  Element.prototype[m] = function (...nodes) { return orig.apply(this, nodes.flat(Infinity).filter((x) => x != null && x !== false)); };
}
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "value") el.value = v;
    else if (v === true) el.setAttribute(k, "");
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  return el;
}
const ICONS = {
  server: [["rect", { x: 3, y: 3, width: 18, height: 7, rx: 2 }], ["rect", { x: 3, y: 14, width: 18, height: 7, rx: 2 }], ["path", { d: "M7 6.5h.01M7 17.5h.01" }]],
  search: [["circle", { cx: 11, cy: 11, r: 7 }], ["path", { d: "M16.5 16.5L21 21" }]],
  film: [["rect", { x: 3, y: 4, width: 18, height: 16, rx: 2 }], ["path", { d: "M8 4v16M16 4v16M3 9h5M3 15h5M16 9h5M16 15h5" }]],
  wallet: [["rect", { x: 3, y: 6, width: 18, height: 14, rx: 2 }], ["path", { d: "M3 10h18M16.5 14.5h.01" }]],
  news: [["rect", { x: 4, y: 4, width: 16, height: 16, rx: 2 }], ["path", { d: "M8 9h8M8 13h8M8 17h4" }]],
  grid: [["rect", { x: 4, y: 4, width: 6.5, height: 6.5, rx: 1.5 }], ["rect", { x: 13.5, y: 4, width: 6.5, height: 6.5, rx: 1.5 }], ["rect", { x: 4, y: 13.5, width: 6.5, height: 6.5, rx: 1.5 }], ["rect", { x: 13.5, y: 13.5, width: 6.5, height: 6.5, rx: 1.5 }]],
  more: [["circle", { cx: 5, cy: 12, r: 1.4 }], ["circle", { cx: 12, cy: 12, r: 1.4 }], ["circle", { cx: 19, cy: 12, r: 1.4 }]],
  notes: [["path", { d: "M6 3h9l3 3v15H6z" }], ["path", { d: "M9 12h6M9 16h6" }]],
  bell: [["path", { d: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" }], ["path", { d: "M10 21h4" }]],
  swap: [["path", { d: "M7 7h13l-3-3M17 17H4l3 3" }]],
  home: [["path", { d: "M4 11l8-7 8 7M6 10v10h12V10" }]],
  plus: [["path", { d: "M12 5v14M5 12h14" }]],
  link: [["path", { d: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" }]],
  spark: [["path", { d: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" }]],
  save: [["path", { d: "M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6" }]],
  gear: [["circle", { cx: 12, cy: 12, r: 3 }], ["path", { d: "M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" }]],
  tools: [["path", { d: "M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z" }]],
  user: [["circle", { cx: 12, cy: 8, r: 4 }], ["path", { d: "M4 21a8 8 0 0 1 16 0" }]],
  chev: [["path", { d: "M9 6l6 6-6 6" }]],
  back: [["path", { d: "M15 6l-6 6 6 6" }]],
  reload: [["path", { d: "M19.5 12a7.5 7.5 0 1 1-2.2-5.3L20 9.4M20 4.5v4.9h-4.9" }]],
  log: [["path", { d: "M5 6h14M5 11h14M5 16h9" }]],
  pause: [["path", { d: "M9 6v12M15 6v12" }]], play: [["path", { d: "M8 5.5v13l10-6.5z" }]], close: [["path", { d: "M6.5 6.5l11 11M17.5 6.5l-11 11" }]],
  check: [["path", { d: "M5 12.5l4.5 4.5L19 7.5" }]],
  send: [["path", { d: "M5 12h14M13 6l6 6-6 6" }]],
};
function icon(name) {
  const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
  for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", class: "ico" })) svg.setAttribute(k, v);
  for (const [tag, attrs] of ICONS[name] || []) { const el = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); svg.append(el); }
  return svg;
}
const SVGNS = "http://www.w3.org/2000/svg";
function s(tag, attrs, ...kids) {
  const el = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v);
  for (const kid of kids.flat()) if (kid != null) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  return el;
}
const $ = (id) => document.getElementById(id);
// 🌐 язык панели (из /api/me): непереведённое остаётся по-русски
let LANG = "ru";
const TR = {
  "Главная": ["Home", "Головна"], "Сервер": ["Server", "Сервер"], "Новости": ["News", "Новини"], "Деньги": ["Money", "Гроші"], "Ещё": ["More", "Ще"],
  "Настройки": ["Settings", "Налаштування"], "Новости, категории и источники": ["News, categories and sources", "Новини, категорії та джерела"],
  "Инструменты": ["Tools", "Інструменти"], "Конвертер файлов, сборка PDF, скачивание": ["File converter, PDF merge, downloads", "Конвертер файлів, PDF, завантаження"],
  "Кино и сериалы": ["Movies and shows", "Кіно та серіали"], "Поиск, загрузки, новинки": ["Search, downloads, new releases", "Пошук, завантаження, новинки"],
  "Слежка за ценами": ["Price tracking", "Стеження за цінами"], "Цены и изменения на страницах": ["Prices and page changes", "Ціни та зміни на сторінках"],
  "Напоминания": ["Reminders", "Нагадування"], "Разовые и повторяющиеся": ["One-time and recurring", "Разові та повторювані"],
  "Заметки": ["Notes", "Нотатки"], "Быстрые записи": ["Quick notes", "Швидкі записи"],
  "Спросить ИИ": ["Ask the assistant", "Запитати асистента"], "Локальная модель на сервере": ["Local model on the server", "Локальна модель на сервері"],
  "Бэкап и статистика": ["Backup and stats", "Бекап і статистика"], "Копии данных бота": ["Copies of bot data", "Копії даних бота"],
  "Разделы": ["Sections", "Розділи"], "Курс P2P": ["P2P rate", "Курс P2P"], "Контейнеры": ["Containers", "Контейнери"], "Службы": ["Services", "Служби"], "Процессы": ["Processes", "Процеси"],
  "Графики и отчёт": ["Charts and report", "Графіки та звіт"], "Журналы": ["Logs", "Журнали"], "Питание и ремонт": ["Power and repair", "Живлення та ремонт"], "Другие машины": ["Other machines", "Інші машини"],
  "Рассылка": ["Digest", "Розсилка"], "Источники": ["Sources", "Джерела"], "Что присылать": ["What to send", "Що надсилати"], "Пороги тревог": ["Alert limits", "Пороги тривог"], "Сценарии": ["Scenarios", "Сценарії"],
  "Подключения": ["Connections", "Підключення"], "Показать и скрыть": ["Show and hide", "Показати та сховати"], "Свои модули": ["Own modules", "Власні модулі"], "Каталог": ["Catalogue", "Каталог"],
  "Общие": ["General", "Загальні"], "Люди": ["People", "Люди"], "Бэкап": ["Backup", "Бекап"], "О боте": ["About", "Про бота"], "Дом": ["Home devices", "Дім"], "Сегодня": ["Today", "Сьогодні"],
  "Что работает": ["What is running", "Що працює"], "Если что-то не так": ["If something is wrong", "Якщо щось не так"], "Управление": ["Control", "Керування"], "Уведомления": ["Notifications", "Сповіщення"],
  "Приложения и разделы": ["Apps and sections", "Застосунки та розділи"], "Бот": ["Bot", "Бот"], "Поиск": ["Search", "Пошук"], "Добавить": ["Add", "Додати"],
  "Всё в порядке": ["All good", "Усе гаразд"], "Приложения": ["Apps", "Застосунки"], "Ссылка": ["Link", "Посилання"],
  "Начало работы": ["Getting started", "Початок роботи"], "из": ["of", "з"], "Скрыть": ["Hide", "Сховати"],
  "Доброй ночи": ["Good night", "Доброї ночі"], "Доброе утро": ["Good morning", "Доброго ранку"], "Добрый день": ["Good afternoon", "Доброго дня"], "Добрый вечер": ["Good evening", "Доброго вечора"],
};
const T = (s) => (LANG !== "ru" && TR[s] ? TR[s][LANG === "en" ? 0 : 1] : s);
const LOCALE = () => (LANG === "en" ? "en-GB" : LANG === "uk" ? "uk-UA" : "ru-RU");
const fmtBytes = (n) => { n = Number(n) || 0; const u = ["Б", "КБ", "МБ", "ГБ", "ТБ"]; let i = 0; while (n >= 1024 && i < 4) { n /= 1024; i++; } return (n >= 100 || i === 0 ? n.toFixed(0) : n.toFixed(1)) + " " + u[i]; };
const fmtSpeed = (n) => fmtBytes(n) + "/с";
const fmtDur = (sec) => { sec = Math.floor(sec || 0); const d = Math.floor(sec / 86400), hh = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60); return d ? `${d} д ${hh} ч` : hh ? `${hh} ч ${m} мин` : `${m} мин`; };
const fmtAgo = (ts) => { if (!ts) return "ещё нет"; const d = Math.max(0, Date.now() / 1000 - ts); return d < 90 ? "только что" : d < 3600 ? `${Math.floor(d / 60)} мин назад` : d < 86400 ? `${Math.floor(d / 3600)} ч назад` : `${Math.floor(d / 86400)} дн назад`; };
const fmtDate = (ts) => new Date(ts * 1000).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const num = (v, d = 0) => (v == null ? "—" : Number(v).toLocaleString("ru-RU", { maximumFractionDigits: d, minimumFractionDigits: 0 }));
const money = (v, cur) => (v == null ? "—" : num(v, Math.abs(v - Math.round(v)) < 0.005 ? 0 : 2) + " " + (cur || ""));
const cents = (c, cur) => money(c / 100, cur);
const SIGNS = { UAH: "₴", USD: "$", EUR: "€", RUB: "₽", KZT: "₸", PLN: "zł", GBP: "£" };
const fiatSign = (code) => SIGNS[String(code || "").toUpperCase()] || code || "";
// Плитки из /api/me: какие интеграции подключены. Пока не знаем (гость, старый сервер) — ничего не прячем.
let TILES = null;
const has = (id) => !TILES || TILES.some((t) => t.id === id && t.connected);
const pct = (v) => (v == null ? "—" : Math.round(v) + "%");
const sev = (v, w = 75, b = 90) => (v >= b ? "bad" : v >= w ? "warn" : "ok");

let toastTimer;
function toast(msg, err) { const t = $("toast"); t.textContent = msg; t.className = "toast" + (err ? " err" : ""); t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), err ? 5000 : 2600); }
function haptic(kind) { try { tg && tg.HapticFeedback && tg.HapticFeedback.notificationOccurred(kind); } catch (e) {} }

async function api(method, path, body) {
  const init = tg ? tg.initData : "";
  let res;
  try {
    res = await fetch(path, { method, headers: { Authorization: "tma " + init, "Content-Type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch (e) { throw new Error("нет связи с сервером"); }
  let data = null;
  try { data = await res.json(); } catch (e) {}
  if (!res.ok) throw new Error((data && data.error) || "ошибка " + res.status);
  return data;
}
const get = (p) => api("GET", p);
const post = (p, b) => api("POST", p, b || {});
const del = (p) => api("DELETE", p);
// действие по кнопке: показывает результат и блокирует кнопку на время запроса
function act(fn, ok) {
  return async (ev) => {
    const btn = ev.currentTarget; btn.disabled = true;
    try { const r = await fn(); haptic("success"); if (ok) toast(typeof ok === "function" ? ok(r) : ok); } catch (e) { haptic("error"); toast(e.message, true); } finally { btn.disabled = false; }
  };
}
function confirmAsk(text) {
  return new Promise((resolve) => { if (tg && tg.showConfirm) tg.showConfirm(text, resolve); else resolve(window.confirm(text)); });
}

// ---------------------------------------------------------------- листы и графики
function sheet(...content) { const c = $("sheet-card"); c.replaceChildren(...content.flat().filter((x) => x != null && x !== false)); $("sheet").hidden = false; }
function closeSheet() { $("sheet").hidden = true; }
$("sheet").addEventListener("click", (e) => { if (e.target.id === "sheet") closeSheet(); });

function tile(label, value, text, color) {
  const v = Math.max(0, Math.min(100, value || 0)), col = color || { ok: "var(--ok)", warn: "var(--warn)", bad: "var(--bad)" }[sev(v)];
  return h("div", { class: "tile" }, h("div", { class: "l" }, label), h("div", { class: "v" }, text), h("div", { class: "bar" }, h("i", { style: `width:${v}%;background:${col}` })));
}

// series: [{name, color, points:[[x,y],...]}]; opts: {height, fmtY, fmtX, step, target, minY, maxY}
function lineChart(series, opts = {}) {
  const W = 640, H = opts.height || 190, L = 52, R = 10, T = 10, B = 22;
  const all = series.flatMap((x) => x.points);
  if (!all.length) return h("div", { class: "empty" }, "Данных пока нет");
  let x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0]));
  let y0 = opts.minY ?? Math.min(...all.map((p) => p[1])), y1 = opts.maxY ?? Math.max(...all.map((p) => p[1]));
  if (opts.target != null) { y0 = Math.min(y0, opts.target); y1 = Math.max(y1, opts.target); }
  if (x1 === x0) x1 = x0 + 1; if (y1 === y0) { y1 += 1; y0 -= 1; }
  const pad = (y1 - y0) * 0.08; if (opts.minY == null) y0 -= pad; if (opts.maxY == null) y1 += pad;
  const X = (x) => L + (x - x0) / (x1 - x0) * (W - L - R), Y = (y) => T + (1 - (y - y0) / (y1 - y0)) * (H - T - B);
  const svg = s("svg", { class: "chart", viewBox: `0 0 ${W} ${H}`, role: "img" });
  const fy = opts.fmtY || ((v) => num(v, 0));
  for (let i = 0; i <= 3; i++) {
    const v = y0 + (y1 - y0) * i / 3, y = Y(v);
    svg.append(s("line", { x1: L, x2: W - R, y1: y, y2: y, stroke: "var(--line)", "stroke-width": 1, opacity: .6 }), s("text", { x: L - 6, y: y + 3, "text-anchor": "end" }, fy(v)));
  }
  const fx = opts.fmtX || ((v) => new Date(v * 1000).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }));
  svg.append(s("text", { x: L, y: H - 6 }, fx(x0)), s("text", { x: W - R, y: H - 6, "text-anchor": "end" }, fx(x1)));
  if (opts.target != null) svg.append(s("line", { x1: L, x2: W - R, y1: Y(opts.target), y2: Y(opts.target), stroke: "var(--pink)", "stroke-dasharray": "5 4", "stroke-width": 1.5 }));
  for (const ser of series) {
    let d = "";
    ser.points.forEach((p, i) => {
      if (opts.step && i) d += `L${X(p[0]).toFixed(1)} ${Y(ser.points[i - 1][1]).toFixed(1)}`;
      d += (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1);
    });
    svg.append(s("path", { d, fill: "none", stroke: ser.color, "stroke-width": 2, "stroke-linejoin": "round" }));
    if (ser.points.length < 40) for (const p of ser.points) svg.append(s("circle", { cx: X(p[0]), cy: Y(p[1]), r: 2.6, fill: ser.color }));
  }
  const legend = series.length > 1 || series[0].name ? h("div", { class: "legend" }, series.map((x) => h("span", {}, h("i", { style: `background:${x.color}` }), x.name))) : null;
  return h("div", {}, svg, legend);
}
function spark(values, color) {
  if (values.length < 2) return h("span");
  const W = 120, H = 28, mn = Math.min(...values), mx = Math.max(...values) || 1, span = mx - mn || 1;
  const d = values.map((v, i) => `${i ? "L" : "M"}${(i / (values.length - 1) * W).toFixed(1)} ${(H - 2 - (v - mn) / span * (H - 4)).toFixed(1)}`).join("");
  return s("svg", { class: "spark", viewBox: `0 0 ${W} ${H}`, width: W, height: H }, s("path", { d, fill: "none", stroke: color || "var(--neon)", "stroke-width": 1.6 }));
}

// Лицо UNI: по глазам видно, как себя чувствует сервер
const EYES = {
  ok: "M82 76c5-26 41-26 46 0M192 76c5-26 41-26 46 0", // улыбается
  sleep: "M84 66h42M194 66h42", // ночь, всё спокойно
  busy: "M105 48v28M215 48v28", // широко открыты: много работы
  hot: "M84 68l42-14M236 68l-42-14", // устал: жарко или тесно
  bad: "M90 46l32 32M122 46l-32 32M198 46l32 32M230 46l-32 32", // что-то упало
  lost: "M105 64h.01M215 64h.01", // связи нет
};
const MOOD_TONE = { hot: "warn", busy: "warn", bad: "bad", lost: "quiet" };
function face(mood) {
  return s("svg", { class: "visor" + (mood === "busy" || mood === "lost" ? " awake" : ""), viewBox: "0 0 320 124", "aria-hidden": "true" },
    s("rect", { class: "ear", x: 0, y: 40, width: 12, height: 44, rx: 6 }), s("rect", { class: "ear", x: 308, y: 40, width: 12, height: 44, rx: 6 }),
    s("rect", { class: "glass", x: 22, y: 2, width: 276, height: 120, rx: 46 }), s("g", { class: "eyes" }, s("path", { class: "eye", d: EYES[mood] })));
}
const INK = "#101c40";

const card = (title, ...body) => h("section", { class: "card" }, title ? h("h3", {}, title) : null, ...body);
const row = (main, sub, right) => h("div", { class: "row" }, h("div", { class: "grow" }, h("div", { class: "t" }, main), sub ? h("div", { class: "s" }, sub) : null), right);
const loading = () => h("div", { class: "skel" }, h("i"), h("i"), h("i"));
const failure = (e) => card(null, h("div", { class: "bad" }, "" + e.message), h("div", { class: "dim" }, "Если сервис не подключён — проверьте .env и /doctor в боте."));
async function section(title, loader, render) {
  const box = card(title, loading());
  loader().then((d) => { box.replaceChildren(title ? h("h3", {}, title) : null, ...[].concat(render(d))); }).catch((e) => { box.replaceChildren(title ? h("h3", {}, title) : null, h("div", { class: "bad" }, "" + e.message)); });
  return box;
}

// ---------------------------------------------------------------- 🖥 СЕРВЕР
let timers = [];
function every(fn, ms) { timers.push(setInterval(fn, ms)); }
function clearTimers() { timers.forEach(clearInterval); timers = []; }

const dots = (state) => h("span", { class: "dot " + (state === "active" ? "ok" : state === "failed" ? "bad" : "warn") });
async function viewServer(root) {
  const top = h("div"), facts = {};
  const fact = (k) => (facts[k] = h("span", { class: "fact" }));
  const go = (k) => (subOn(k) ? li(T(SUBS[k][1]), T(SUBS[k][2]), fact(k), () => show(k)) : null);
  root.append(top,
    group("Что работает", go("containers"), go("srvapps"), go("services"), go("processes")),
    group("Если что-то не так", go("charts"), go("logs")),
    group("Управление", go("power"), go("servers")));
  const put = (k, text, bad) => { if (facts[k]) { facts[k].textContent = text; facts[k].classList.toggle("bad", !!bad); } };
  async function refresh() {
    let o;
    try { o = await get("/api/overview"); } catch (e) { top.replaceChildren(failure(e)); return; }
    $("host").textContent = o.host;
    const sy = o.system;
    if (sy) {
      const disk = (sy.disks || []).slice().sort((a, b) => b.percent - a.percent)[0];
      top.replaceChildren(h("section", { class: "uni" }, h("div", { class: "tiles", style: "margin-top:0" },
        tile("CPU", sy.cpu_percent, pct(sy.cpu_percent), INK), tile("Память", sy.ram_percent, pct(sy.ram_percent), INK),
        disk ? tile("Диск " + disk.mountpoint, disk.percent, pct(disk.percent), INK) : null,
        sy.temperature ? tile("Темп.", sy.temperature.current, Math.round(sy.temperature.current) + "°", INK) : null),
        h("div", { class: "row" }, h("div", { class: "grow dim" }, "Работает " + fmtDur(sy.uptime_sec)), o.spark.length > 2 ? spark(o.spark.map((p) => p.cpu)) : null)));
    }
    if (!o.services.error) { const down = o.services.filter((u) => u.active_state !== "active"); put("services", down.length ? `не работают: ${down.length}` : `${o.services.length} в порядке`, down.length); }
  }
  await refresh(); every(refresh, 6000);
  if (subOn("containers")) get("/api/docker").then((l) => { const n = l.filter((c) => c.problem || c.state !== "running").length; put("containers", n ? `с проблемой: ${n}` : `${l.length} в порядке`, n); }).catch(() => put("containers", "нет связи", true));
}
async function viewContainers(root) { root.append(await dockerCard()); }
async function viewSrvApps(root) { root.append(await appsCards()); }
async function viewLogs(root) { root.append(await logsCard()); }
async function viewProcesses(root) {
  root.append(await section(null, () => get("/api/top"), (list) => list.map((p) => row(p.name, `PID ${p.pid}`, h("span", { class: "dim" }, fmtBytes(p.rss) + ", " + num(p.mem_percent, 1) + "%")))));
}
async function viewServices(root) {
  const o = await get("/api/overview");
  root.append(card(null, ...(o.services.error ? [h("div", { class: "bad" }, o.services.error)] : o.services.map((u) =>
    row([dots(u.active_state), " ", u.name], u.error || `${u.active_state}${u.sub_state ? ", " + u.sub_state : ""}`,
      o.restartable.includes(u.name) ? h("button", { class: "btn sm", "aria-label": "Перезапустить " + u.name, onclick: act(async () => { if (!(await confirmAsk("Перезапустить " + u.name + "?"))) return; const r = await post("/api/services/restart", { unit: u.name }); if (!r.ok) throw new Error(r.message); return r; }, "Перезапущено") }, icon("reload")) : null)))));
}
async function viewPower(root) {
  const o = await get("/api/overview");
  root.append(card("Питание", o.power_enabled ? h("div", { class: "inline" },
    h("button", { class: "btn", onclick: act(async () => { if (await confirmAsk("Перезагрузить сервер?")) await post("/api/power", { action: "reboot", confirm: true }); }, "Команда отправлена") }, "Перезагрузить"),
    h("button", { class: "btn bad", onclick: act(async () => { if (await confirmAsk("ВЫКЛЮЧИТЬ сервер? Включить его удалённо будет нельзя.")) await post("/api/power", { action: "poweroff", confirm: true }); }, "Команда отправлена") }, "Выключить"))
    : h("div", { class: "dim small" }, "Выключено. Включается на сервере: POWER_ENABLED=true в .env.")), await repairCard());
}
async function viewCharts(root) {
  const histBox = h("div"); root.append(histBox);
  const names = { "6h": "6 ч", "24h": "24 ч", "7d": "7 дн" };
  let period = "24h";
  const chips = () => h("div", { class: "chips" }, Object.keys(names).map((p) => h("button", { class: "chip" + (p === period ? " on" : ""), onclick: () => { period = p; hist(); } }, names[p])));
  async function hist() {
    histBox.replaceChildren(card("История", chips(), loading()));
    try {
      const d = await get("/api/history?period=" + period);
      const pts = (k) => d.rows.filter((r) => r[k] != null).map((r) => [r.ts, r[k]]);
      const st = d.stats;
      histBox.replaceChildren(card("История", chips(),
        lineChart([{ name: "CPU %", color: "var(--neon)", points: pts("cpu") }, { name: "RAM %", color: "var(--pink)", points: pts("ram") }], { minY: 0, maxY: 100, fmtY: (v) => Math.round(v) + "%" }),
        pts("temp").length ? lineChart([{ name: "Температура °C", color: "var(--warn)", points: pts("temp") }], { height: 140, fmtY: (v) => Math.round(v) + "°" }) : null,
        st ? h("div", { class: "dim" }, `CPU ср. ${pct(st.cpu_avg)} / макс ${pct(st.cpu_max)}, RAM ср. ${pct(st.ram_avg)} / макс ${pct(st.ram_max)}` + (st.temp_max != null ? `, темп. макс ${Math.round(st.temp_max)}°` : "")) : null));
    } catch (e) { histBox.replaceChildren(failure(e)); }
  }
  hist();
  root.append(reportCard());
}

// 📈 9.3: отчёт за неделю, месяц, год (часовые итоги, сравнение с прошлым периодом)
function reportCard() {
  const box = h("div"), names = { week: "Неделя", month: "Месяц", year: "Год" };
  let period = "week";
  const chips = () => h("div", { class: "chips" }, Object.keys(names).map((p) => h("button", { class: "chip" + (p === period ? " on" : ""), onclick: () => { period = p; load(); } }, names[p])));
  const delta = (now, before) => before == null ? "" : Math.abs(now - before) < 1 ? ", как раньше" : `, ${now > before ? "+" : "−"}${Math.abs(now - before).toFixed(0)} п.п.`;
  async function load() {
    box.replaceChildren(card("Отчёт", chips(), loading()));
    try {
      const r = (await get("/api/report?period=" + period)).report;
      if (!r) { box.replaceChildren(card("Отчёт", chips(), h("div", { class: "dim" }, "Истории пока нет: первый час появится через час после запуска."))); return; }
      box.replaceChildren(card("Отчёт", chips(),
        r.points.length > 1 ? lineChart([{ name: "CPU %", color: "var(--neon)", points: r.points.map((p) => [p[0], p[1]]) }, { name: "RAM %", color: "var(--pink)", points: r.points.map((p) => [p[0], p[2]]) }], { minY: 0, maxY: 100, fmtY: (v) => Math.round(v) + "%" }) : null,
        row("CPU", `в среднем ${pct(r.cpu_avg)}${delta(r.cpu_avg, r.prev_cpu_avg)}`, h("span", { class: "dim" }, "пик " + pct(r.cpu_max))),
        row("Память", `в среднем ${pct(r.ram_avg)}${delta(r.ram_avg, r.prev_ram_avg)}`, h("span", { class: "dim" }, "пик " + pct(r.ram_max))),
        r.temp_max != null ? row("Температура", "максимум", h("span", { class: "dim" }, Math.round(r.temp_max) + "°")) : null,
        r.disk_end != null ? row("Диск /", r.disk_start != null ? `было ${pct(r.disk_start)}` : "", h("span", { class: "dim" }, pct(r.disk_end))) : null,
        r.coverage < 0.9 ? h("div", { class: "dim" }, `Данные есть за ${Math.round(r.coverage * 100)}% периода.`) : null));
    } catch (e) { box.replaceChildren(failure(e)); }
  }
  load();
  return box;
}

async function dockerCard() {
  const box = card(null, loading());
  const load = async () => {
    try {
      const list = await get("/api/docker");
      box.replaceChildren(...list.map((c) =>
        row([h("span", { class: "dot " + (c.state === "running" && !c.problem ? "ok" : c.state === "running" ? "warn" : "bad") }), " ", c.name], c.problem || c.status,
          h("span", {}, h("button", { class: "btn sm", onclick: () => showLogs(c.name) }, icon("log")), " ", h("button", { class: "btn sm", onclick: act(async () => { if (!(await confirmAsk("Перезапустить " + c.name + "?"))) return; const r = await post("/api/docker/restart", { name: c.name }); if (!r.ok) throw new Error(r.message); load(); }, "Перезапущен") }, icon("reload"))))));
    } catch (e) { box.replaceChildren(h("div", { class: "dim" }, e.message)); }
  };
  async function showLogs(name) {
    sheet(h("h3", {}, name), loading());
    try { const r = await get("/api/docker/logs?name=" + encodeURIComponent(name)); sheet(h("h3", {}, "Логи " + name), h("pre", { class: "log" }, r.text || "пусто"), h("button", { class: "btn", onclick: closeSheet }, "Закрыть")); } catch (e) { sheet(failure(e), h("button", { class: "btn", onclick: closeSheet }, "Закрыть")); }
  }
  load(); return box;
}

async function logsCard() {
  return section(null, () => get("/api/logs"), (first) => {
    const sel = h("select", {}, first.units.map((u) => h("option", { value: u }, u)));
    const out = h("pre", { class: "log", style: "margin-top:12px;max-height:60vh" }, "Загружаю…");
    const read = async () => { const r = await get(`/api/logs?unit=${encodeURIComponent(sel.value)}&lines=80`); out.textContent = r.error || r.text || "пусто"; out.scrollTop = out.scrollHeight; };
    sel.addEventListener("change", () => read().catch((e) => toast(e.message, true)));
    if (first.units.length) read().catch((e) => (out.textContent = e.message));
    return [h("div", { class: "inline" }, sel, h("button", { class: "btn", "aria-label": "Обновить", onclick: act(read) }, icon("reload"))), out];
  });
}

async function appsCards() {
  const wrap = h("div", { class: "grid" });
  wrap.append(loading());
  get("/api/apps").then((a) => {
    wrap.replaceChildren();
    if (a.qbit) wrap.append(qbitCard(a.qbit));
    if (a.adguard) wrap.append(adguardCard(a.adguard));
    if (a.speedtest) wrap.append(speedCard(a.speedtest));
    if (a.jellyfin) wrap.append(jellyCard(a.jellyfin));
    if (a.tailscale) wrap.append(tailCard(a.tailscale));
  }).catch((e) => wrap.replaceChildren(failure(e)));
  return wrap;
}
const errCard = (title, d) => h("section", { class: "card note" }, h("span", { class: "dot bad" }), h("b", {}, title), h("span", { class: "dim" }, String(d.error || "").split(" (")[0]));
function qbitCard(d) {
  if (d.error) return errCard("qBittorrent", d);
  const magnet = h("input", { placeholder: "magnet:?xt=…" });
  return card("qBittorrent", h("div", { class: "inline" }, h("div", {}, h("div", { class: "big ok" }, "Приём " + fmtSpeed(d.transfer.dl_speed)), h("div", { class: "dim" }, "Отдача " + fmtSpeed(d.transfer.up_speed))),
    h("span", { class: "right" }, h("button", { class: "btn sm", onclick: act(() => post("/api/qbit/toggle", { pause: true }), "Все на паузе") }, icon("pause")), " ", h("button", { class: "btn sm", onclick: act(() => post("/api/qbit/toggle", { pause: false }), "Запущено") }, icon("play")))),
    ...d.torrents.slice(0, 12).map((t) => h("div", { class: "row" }, h("div", { class: "grow" }, h("div", { class: "t" }, t.name), h("div", { class: "bar" }, h("i", { style: `width:${Math.round(t.progress * 100)}%` })), h("div", { class: "s" }, `${Math.round(t.progress * 100)}%, ${t.state}, ${fmtBytes(t.size)}` + (t.dlspeed ? ", " + fmtSpeed(t.dlspeed) : "")))),
    ), h("div", { class: "inline", style: "margin-top:10px" }, magnet, h("button", { class: "btn", onclick: act(async () => { await post("/api/qbit/magnet", { magnet: magnet.value }); magnet.value = ""; }, "Добавлено") }, "Добавить")));
}
function adguardCard(d) {
  if (d.error) return errCard("AdGuard Home", d);
  return card("AdGuard Home", h("div", { class: "grid g2" }, h("div", {}, h("div", { class: "big" }, num(d.queries)), h("div", { class: "dim" }, "запросов")), h("div", {}, h("div", { class: "big pink" }, pct(d.queries ? d.blocked / d.queries * 100 : 0)), h("div", { class: "dim" }, "заблокировано"))),
    h("div", { class: "row" }, h("div", { class: "grow" }, "Защита " + (d.protection ? "включена" : "выключена")),
      h("button", { class: "btn sm" + (d.protection ? "" : " pink"), onclick: act(() => post("/api/adguard/protection", { enabled: !d.protection }), "Готово") }, d.protection ? "Выключить" : "Включить"),
      d.protection ? h("button", { class: "btn sm", onclick: act(() => post("/api/adguard/protection", { enabled: false, minutes: 15 }), "На 15 минут") }, "на 15 мин") : null),
    ...(d.top_blocked || []).slice(0, 5).map(([name, n]) => row(name, null, h("span", { class: "dim" }, n))));
}
function speedCard(d) {
  if (d.error) return errCard("Speedtest", d);
  return card("Speedtest", d ? h("div", { class: "grid g4" }, h("div", {}, h("div", { class: "big ok" }, num(d.download_mbps, 0)), h("div", { class: "dim" }, "приём")), h("div", {}, h("div", { class: "big" }, num(d.upload_mbps, 0)), h("div", { class: "dim" }, "отдача")), h("div", {}, h("div", { class: "big" }, num(d.ping_ms, 0)), h("div", { class: "dim" }, "пинг, мс")), h("div", { class: "dim small", style: "grid-column:1/-1" }, "Скорость в Мбит/с")) : h("div", { class: "empty" }, "Замеров нет"),
    h("button", { class: "btn", onclick: act(() => post("/api/speedtest/run"), "Замер запущен — результат через минуту") }, "Новый замер"));
}
function jellyCard(d) {
  if (d.error) return errCard("Jellyfin", d);
  return card("Jellyfin", ...(d.now_playing.length ? d.now_playing.map((p) => row(p.title, `${p.user}, ${p.device}`, h("span", { class: "dim" }, p.progress != null ? Math.round(p.progress) + "%" : ""))) : [h("div", { class: "dim" }, "Сейчас ничего не играет")]),
    h("div", { class: "dim", style: "margin-top:8px" }, "Недавно добавлено: " + d.recent.map((m) => m.title).join(", ")));
}
function tailCard(d) {
  if (d.error) return errCard("Tailscale", d);
  return card("Tailscale", h("div", { class: "dim" }, `${d.nodes.filter((n) => n.online).length} из ${d.nodes.length} онлайн`), ...d.nodes.map((n) => row([h("span", { class: "dot " + (n.online ? "ok" : "bad") }), " ", n.name + (n.is_self ? " (этот сервер)" : "")], `${n.ip}, ${n.os}`)));
}

// ---------------------------------------------------------------- 🔎 САЙТЫ
async function viewSites(root) {
  const list = h("div", { class: "grid" });
  root.append(addSiteCard(() => load()), list);
  async function load() {
    list.replaceChildren(loading());
    try {
      const d = await get("/api/sites");
      if (!d.sites.length) { list.replaceChildren(card(null, h("div", { class: "empty" }, "Пока ничего не отслеживается. Добавьте ссылку на товар выше."))); return; }
      list.replaceChildren(...d.sites.map((x) => siteRow(x, d.currency)));
    } catch (e) { list.replaceChildren(failure(e)); }
  }
  function siteRow(x, cur) {
    
    const drop = x.last_price != null && x.price != null && x.price !== x.last_price;
    return h("div", { class: "card", style: "cursor:pointer", onclick: () => openSite(x.uuid, cur) },
      h("div", { class: "row", style: "border:0;padding:0" }, h("div", { class: "grow" }, h("div", { class: "t" }, x.name), h("div", { class: "s" }, new URL(x.url).hostname + ", " + (x.paused ? "на паузе, " : "") + (x.is_price ? "проверено " : "изменялось ") + fmtAgo(x.is_price ? x.last_checked : x.last_changed))),
        x.is_price && x.price != null ? h("div", { style: "text-align:right" }, h("div", { class: "big " + (drop ? (x.price < x.last_price ? "ok" : "bad") : "") }, money(x.price, cur)), drop ? h("div", { class: "s" }, "было " + money(x.last_price, cur)) : null, x.target ? h("div", { class: "s pink" }, "цель " + money(x.target, cur)) : null) : null),
      x.error ? h("div", { class: "bad s" }, x.error) : null);
  }
  async function openSite(uuid, cur) {
    sheet(loading());
    try {
      const d = await get("/api/sites/" + uuid), x = d.site, st = d.stats;
      const target = h("input", { type: "number", step: "any", placeholder: "Цена-цель, например 1100", value: x.target || "" });
      const act2 = (fn, ok) => act(async () => { await fn(); openSite(uuid, cur); load(); }, ok);
      sheet(h("h3", {  }, x.name), h("a", { href: x.url, target: "_blank", rel: "noopener noreferrer", class: "dim" }, new URL(x.url).hostname + ""),
        x.is_price ? h("div", {}, h("div", { class: "big" }, money(x.price, cur)), st ? h("div", { class: "dim" }, `За всё время: ${money(st.lowest, cur)} … ${money(st.highest, cur)}`) : null, x.in_stock != null ? h("div", { class: x.in_stock ? "ok" : "bad" }, x.in_stock ? "В наличии" : "Нет в наличии") : null) : null,
        d.series.length ? lineChart([{ name: "", color: "var(--neon)", points: d.series }], { step: true, target: x.target, fmtY: (v) => num(v, 0) }) : null,
        x.error ? h("div", { class: "bad" }, "" + x.error + (x.blocked ? (x.browser ? " — сайт не пускает даже браузер" : " — включите «Браузер» ниже") : "")) : null,
        h("div", { class: "dim" }, `Проверено ${fmtAgo(x.last_checked)}, изменялось ${fmtAgo(x.last_changed)}`),
        x.is_price ? h("div", { class: "inline" }, target, h("button", { class: "btn", onclick: act2(() => post(`/api/sites/${uuid}/target`, { price: target.value }), "Цель сохранена") }, "Поставить")) : null,
        h("div", { class: "chips" },
          h("button", { class: "btn sm", onclick: act2(() => post(`/api/sites/${uuid}/check`), "Проверяю…") }, "Проверить"),
          h("button", { class: "btn sm", onclick: act2(() => post(`/api/sites/${uuid}/pause`, { paused: !x.paused }), "Готово") }, x.paused ? "Возобновить" : "Пауза"),
          h("button", { class: "btn sm" + (x.browser ? " pink" : ""), onclick: act2(() => post(`/api/sites/${uuid}/browser`, { on: !x.browser }), "Переключено, проверяю заново") }, "Браузер: " + (x.browser ? "вкл" : "выкл"))),
        h("select", { onchange: (ev) => post(`/api/sites/${uuid}/interval`, { minutes: Number(ev.target.value) }).then(() => toast("Частота изменена")).catch((e) => toast(e.message, true)) },
          [[0, "Частота: как в changedetection"], [15, "Каждые 15 минут"], [60, "Каждый час"], [180, "Каждые 3 часа"], [720, "Каждые 12 часов"], [1440, "Раз в сутки"]].map(([v, t]) => h("option", { value: v, selected: v === x.interval_min }, t))),
        h("div", { class: "inline" }, h("button", { class: "btn bad", onclick: act(async () => { if (!(await confirmAsk("Удалить слежку?"))) return; await del("/api/sites/" + uuid); closeSheet(); load(); }, "Удалено") }, "Удалить"), h("button", { class: "btn", onclick: closeSheet }, "Закрыть")));
    } catch (e) { sheet(failure(e), h("button", { class: "btn", onclick: closeSheet }, "Закрыть")); }
  }
  await load();
}
function addSiteCard(done) {
  const urls = h("textarea", { placeholder: "Ссылка на товар или страницу (можно несколько, по одной в строке)", rows: 2 });
  let mode = "price"; const modes = h("div", { class: "seg" });
  const drawModes = () => modes.replaceChildren(...[["price", "Цена товара"], ["page", "Любые изменения"]].map(([k, t]) => h("button", { class: mode === k ? "on" : "", onclick: () => { mode = k; drawModes(); } }, t)));
  drawModes();
  const browser = h("input", { type: "checkbox" });
  return card("Новая слежка", urls, modes, h("label", { class: "opt" }, h("span", {}, "Открывать браузером", h("small", {}, "для сайтов с защитой от ботов")), browser),
    h("button", { class: "btn primary block", onclick: act(async () => { const r = await post("/api/sites", { urls: urls.value, mode, browser: browser.checked }); urls.value = ""; if (r.failed.length) toast("Не добавлено: " + r.failed.map((f) => f.error).join("; "), true); else toast("Добавлено: " + r.added.length); done(); }) }, "Добавить"));
}

// ---------------------------------------------------------------- 🎬 КИНО
// Серии одного сериала сворачиваем в одну строку: «Джентльмены, 8 сер.»
function groupRecent(items) {
  const kinds = { Episode: "Серия", Movie: "Фильм", Series: "Сериал", Season: "Сезон" }, out = [], seen = new Map();
  for (const m of items) {
    const g = /^(.*?)\s+S\d+E\d+/.exec(m.title || "");
    if (!g) { out.push({ ...m, kind: kinds[m.kind] || m.kind }); continue; }
    const hit = seen.get(g[1]);
    if (hit) { hit.n++; hit.title = `${g[1]}, ${hit.n} сер.`; continue; }
    const entry = { title: g[1], n: 1, kind: "Сериал", year: m.year }; seen.set(g[1], entry); out.push(entry);
  }
  return out;
}
async function viewMovies(root) {
  const q = h("input", { placeholder: "Название фильма или сериала", enterkeyhint: "search" });
  const results = h("div", { class: "grid" });
  const go = act(async () => {
    if (q.value.trim().length < 2) return;
    results.replaceChildren(loading());
    const d = await get("/api/movies/search?q=" + encodeURIComponent(q.value.trim()));
    const items = [...(Array.isArray(d.movies) ? d.movies.map((m) => ({ kind: "movie", id: m.tmdb_id, m, have: m.radarr_id })) : []), ...(Array.isArray(d.shows) ? d.shows.map((m) => ({ kind: "show", id: m.tvdb_id, m, have: m.sonarr_id })) : [])];
    results.replaceChildren(items.length ? card("Найдено", ...items.slice(0, 14).map((it) => row(it.m.title + (it.m.year ? ` (${it.m.year})` : ""), (it.m.overview || "").slice(0, 110), it.have ? h("span", { class: "badge" }, "уже есть") : h("button", { class: "btn sm", onclick: act(async () => { const r = await post("/api/movies/add", { kind: it.kind, id: it.id }); load(); return r; }, (r) => "Добавлено: " + r.title) }, icon("plus"))))) : card(null, h("div", { class: "empty" }, "Ничего не нашлось")));
  });
  root.append(card("Поиск", h("div", { class: "inline" }, q, h("button", { class: "btn", onclick: go }, "Найти"))), results);
  q.addEventListener("keydown", (e) => { if (e.key === "Enter") q.nextSibling.click(); });
  const box = h("div", { class: "grid" }); root.append(box);
  async function load() {
    try {
      const d = await get("/api/movies"); box.replaceChildren();
      const queueCard = (title, data) => {
        if (data == null) return;
        if (data.error) { box.append(errCard(title, data)); return; }
        const rows = data.map((x) => h("div", { class: "row" },
          h("div", { class: "grow" },
            h("div", { class: "t" }, x.title || `Сериал: ${x.episodes} серий в очереди`),
            h("div", { class: "bar" }, h("i", { style: `width:${Math.round(x.progress)}%` })),
            h("div", { class: "s" }, `${Math.round(x.progress)}%` + (x.timeleft ? ", " + x.timeleft : "") + (x.problem ? ", " + x.problem : "")))));
        box.append(card(title, ...(rows.length ? rows : [h("div", { class: "dim" }, "Очередь пуста")])));
      };
      queueCard("Radarr: загрузки", d.movie_queue); queueCard("Sonarr: загрузки", d.show_queue);
      if (d.recent && !d.recent.error) box.append(card("Недавно добавлено", ...groupRecent(d.recent).map((m) => row(m.title, [m.kind, m.year].filter(Boolean).join(", ")))));
      if (!d.radarr && !d.sonarr) box.append(card(null, h("div", { class: "empty" }, "Radarr/Sonarr не подключены")));
    } catch (e) { box.replaceChildren(failure(e)); }
  }
  load();
}

// ---------------------------------------------------------------- 💰 ДЕНЬГИ
function p2pCard(d) {
  const q = d.quote, st = d.stats, cur = fiatSign(d.fiat);
  return card("P2P, продать " + (d.asset || "USDT"), h("div", { class: "grid g2" }, h("div", {}, h("div", { class: "big pink" }, num(q.best, 2) + " " + cur), h("div", { class: "dim" }, "лучшая цена")), h("div", {}, h("div", { class: "big" }, num(q.typical, 2) + " " + cur), h("div", { class: "dim" }, "типичная"))),
    st ? h("div", { class: "dim" }, `24 ч: ${num(st.low, 2)} … ${num(st.high, 2)} (${st.points} точек)`) : null,
    d.points.length > 1 ? lineChart([{ name: "лучшая", color: "var(--pink)", points: d.points.map((p) => [p[0], p[1]]) }, { name: "типичная", color: "var(--neon)", points: d.points.map((p) => [p[0], p[2]]) }], { fmtY: (v) => num(v, 1) }) : null,
    ...q.ads.slice(0, 5).map((a) => row(`${num(a.price, 2)} ${cur}, ${a.merchant || "—"}`, `${a.methods.slice(0, 2).join(", ")}${a.methods.length > 2 ? " +" + (a.methods.length - 2) : ""}${a.finish_rate != null ? ", " + Math.round(a.finish_rate * 100) + "% сделок" : ""}`)));
}
async function viewMoney(root) {
  const text = h("input", { placeholder: "кофе 85", enterkeyhint: "done" });
  const box = h("div", { class: "grid" });
  const add = act(async () => { const r = await post("/api/finance/expense", { text: text.value }); text.value = ""; load(); return r; }, (r) => `Записано: ${cents(Math.abs(r.cents))}` + (r.category ? ", " + r.category : ""));
  if (has("finance")) root.append(card("Быстрая запись", h("div", { class: "inline" }, text, h("button", { class: "btn", onclick: add }, "Записать"))));
  root.append(box);
  text.addEventListener("keydown", (e) => { if (e.key === "Enter") text.nextSibling.click(); });
  async function load() {
    box.replaceChildren(loading());
    const off = Promise.resolve(null);
    const [fin, p2p] = await Promise.allSettled([has("finance") ? get("/api/finance") : off, has("p2p") ? get("/api/p2p") : off]);
    box.replaceChildren();
    if (fin.status === "fulfilled" && fin.value) {
      const d = fin.value, m = d.month, cur = d.currency, max = Math.max(1, ...m.by_category.map((c) => c[1]));
      box.append(card("Этот месяц", h("div", { class: "grid g2" }, h("div", {}, h("div", { class: "big bad" }, cents(m.spent, cur)), h("div", { class: "dim" }, "потрачено")), h("div", {}, h("div", { class: "big ok" }, cents(m.earned, cur)), h("div", { class: "dim" }, "доходы"))),
        ...m.by_category.slice(0, 8).map(([n, v]) => h("div", { class: "row" }, h("div", { class: "grow" }, h("div", { class: "t" }, n), h("div", { class: "bar" }, h("i", { style: `width:${Math.round(v / max * 100)}%` }))), h("span", { class: "dim" }, cents(v, cur))))),
        card("Счета", ...d.accounts.map((a) => row(a.name, a.offbudget ? "вне бюджета" : "", h("b", {}, a.balance != null ? cents(a.balance, cur) : "—")))),
        card("Последние операции", ...(d.recent.length ? d.recent.map((t) => row(t.payee || t.notes || "—", [t.date, t.category].filter(Boolean).join(", "), h("b", { class: t.cents < 0 ? "" : "ok" }, cents(t.cents, cur)))) : [h("div", { class: "empty" }, "Операций нет")])));
    } else if (fin.status === "rejected") box.append(errCard("Actual Budget", { error: fin.reason.message }));
    if (p2p.status === "fulfilled" && p2p.value) {
      box.append(p2pCard(p2p.value));
    } else if (p2p.status === "rejected") box.append(errCard("P2P", { error: p2p.reason.message }));
  }
  load();
}

// ---------------------------------------------------------------- 🗞 НОВОСТИ
async function viewNews(root) {
  if (!IS_GUEST) root.append(h("div", { class: "chips" }, h("button", { class: "chip", onclick: () => show("sources") }, "Источники"), h("button", { class: "chip", onclick: () => show("mailing") }, "Расписание и пересказ")));
  root.append(await section(null, () => get("/api/news"), (items) => items.length ? items.map((n) => h("article", { class: "news" },
    h("div", { class: "meta" }, `${n.feed}, ${fmtDate(n.sent_ts)}`),
    h("div", { class: "head" }, /^https?:\/\//.test(n.link || "") ? h("a", { href: n.link, onclick: (e) => { e.preventDefault(); reader(n.link, n.title); } }, n.title) : n.title),
    n.text ? h("div", { class: "sum" }, n.text) : null)) : [h("div", { class: "empty" }, IS_GUEST ? "Пока ничего не присылал" : "Пока ничего не присылал. Выберите подборки или добавьте свои ленты в «Источниках» выше, и новости начнут приходить по расписанию.")]));
}

// 📖 Режим чтения: статья открывается внутри панели (текстом), оригинал — во встроенном браузере Telegram
function reader(url, title) {
  const host = (() => { try { return new URL(url).hostname; } catch (e) { return ""; } })();
  const body = h("div", { class: "reader" }, loading());
  sheet(h("h3", {  }, title || host), h("div", { class: "dim" }, host), body,
    h("button", { class: "btn", onclick: () => openLink(url) }, "Открыть оригинал"));
  get("/api/read?url=" + encodeURIComponent(url))
    .then((d) => body.replaceChildren(...d.paragraphs.map((p) => h("p", {}, p))))
    .catch((e) => body.replaceChildren(h("div", { class: "bad" }, "Не получилось показать текст: " + e.message), h("div", { class: "dim" }, "Откройте оригинал кнопкой ниже.")));
}

// ---------------------------------------------------------------- ✨ ЕЩЁ: чат, напоминания, заметки, бэкап
// Сворачиваемая карточка: в закрытом виде — одна строка с краткой сводкой
function fold(title, loader, render) {
  const box = h("details", { class: "card fold" }, h("summary", {}, title, h("small", {}, "…")), loading());
  loader().then((d) => { const r = render(d); box.replaceChildren(h("summary", {}, title, h("small", {}, r.sum || "")), ...r.body); })
    .catch((e) => { box.replaceChildren(h("summary", {}, title, h("small", { class: "bad" }, "ошибка")), h("div", { class: "bad" }, e.message)); });
  return box;
}
function chatCard() {
  const history = [], log = h("div", { class: "grid" }), input = h("input", { placeholder: "Спросить локальную модель…", enterkeyhint: "send" });
  let about = false; // 🩺 «о сервере»: ответ по свежим фактам, без истории
  const mode = seg([[false, "Обо всём"], [true, "О сервере"]], false, (v) => { about = v; input.placeholder = v ? "Почему тормозит? Что съело диск?" : "Спросить локальную модель…"; });
  const send = act(async () => {
    const t = input.value.trim(); if (!t) return; input.value = "";
    log.append(h("div", { class: "bubble me" }, t));
    const wait = h("div", { class: "bubble bot dim" }, "думаю… (на процессоре это может занять минуту)"); log.append(wait);
    if (about) { try { const r = await post("/api/ask-server", { question: t }); wait.className = "bubble bot"; wait.textContent = r.reply; } catch (e) { wait.className = "bubble bot bad"; wait.textContent = "" + e.message; } return; }
    history.push({ role: "user", content: t });
    try { const r = await post("/api/chat", { messages: history }); history.push({ role: "assistant", content: r.reply }); wait.className = "bubble bot"; wait.textContent = r.reply; } catch (e) { wait.className = "bubble bot bad"; wait.textContent = "" + e.message; history.pop(); }
  });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") input.nextSibling.click(); });
  return card(null, mode, log, h("div", { class: "inline" }, input, h("button", { class: "btn", onclick: send, "aria-label": "Отправить" }, icon("send"))));
}
async function remindersCard(bare) {
  const head = (n) => (bare ? (n ? null : h("div", { class: "empty" }, "Пока нет. Напишите первое ниже.")) : h("h3", {}, "Напоминания", n ? null : h("small", {}, "пока нет")));
  const box = card(null, loading()), text = h("input", { placeholder: "завтра 9:00 оплатить, каждый пн 9:00 планёрка" });
  async function load() {
    try {
      const items = await get("/api/reminders");
      box.replaceChildren(head(items.length), ...(items.length ? items.map((r) => row(r.text, fmtDate(r.due_ts) + (r.rule_text ? ", " + r.rule_text : ""), h("button", { class: "btn sm bad", onclick: act(async () => { await del("/api/reminders/" + r.id); load(); }) }, icon("close")))) : []),
        h("div", { class: "inline", style: "margin-top:10px" }, text, h("button", { class: "btn", onclick: act(async () => { const r = await post("/api/reminders", { text: text.value }); text.value = ""; load(); return r; }, (r) => "Напомню " + fmtDate(r.due)) }, icon("plus"))));
    } catch (e) { box.replaceChildren(h("h3", {}, "Напоминания"), h("div", { class: "bad" }, e.message)); }
  }
  await load(); return box;
}
async function notesCard(bare) {
  const head = (n) => (bare ? (n ? null : h("div", { class: "empty" }, "Пока нет. Напишите первую ниже.")) : h("h3", {}, "Заметки", n ? null : h("small", {}, "пока нет")));
  const box = card(null, loading()), text = h("textarea", { placeholder: "Новая заметка" });
  async function load() {
    try {
      const items = await get("/api/notes");
      box.replaceChildren(head(items.length), ...(items.length ? items.map((n) => row(n.text, fmtDate(n.ts), h("button", { class: "btn sm bad", onclick: act(async () => { await del("/api/notes/" + n.id); load(); }) }, icon("close")))) : []),
        text, h("button", { class: "btn", style: "margin-top:8px", onclick: act(async () => { await post("/api/notes", { text: text.value }); text.value = ""; load(); }, "Сохранено") }, "Сохранить"));
    } catch (e) { box.replaceChildren(h("h3", {}, "Заметки"), h("div", { class: "bad" }, e.message)); }
  }
  await load(); return box;
}

// ---------------------------------------------------------------- 🏠 ГЛАВНАЯ
const greet = () => { const hr = new Date().getHours(); return T(hr < 5 ? "Доброй ночи" : hr < 12 ? "Доброе утро" : hr < 18 ? "Добрый день" : "Добрый вечер"); };
const plural = (n, a, b, c) => { const m = n % 100, k = n % 10; return n + " " + (m > 10 && m < 20 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c); };
const group = (title, ...rows) => h("section", { class: "grp" }, title ? h("h4", {}, T(title)) : null, h("div", { class: "list" }, ...rows));
const li = (main, sub, right, go) => h(go ? "button" : "div", { class: "li" + (go ? " tap" : ""), onclick: go || null }, h("div", { class: "grow" }, h("div", { class: "t" }, main), sub ? h("div", { class: "s" }, sub) : null), right || null, go ? icon("chev") : null);

function quick(kind) {
  const cfg = {
    spend: { title: "Новая трата", ph: "кофе 85", hint: "Сумма и подпись. Доход — со знаком плюс: +5000 зарплата.", run: (v) => post("/api/finance/expense", { text: v }), ok: (r) => `Записано: ${cents(Math.abs(r.cents))}` + (r.category ? ", " + r.category : "") },
    note: { title: "Новая заметка", ph: "Что запомнить?", multi: true, run: (v) => post("/api/notes", { text: v }), ok: "Заметка сохранена" },
    remind: { title: "Новое напоминание", ph: "завтра 9:00 оплатить", hint: "Можно повторять: «каждый пн 9:00 планёрка».", run: (v) => post("/api/reminders", { text: v }), ok: (r) => "Напомню " + fmtDate(r.due) },
    link: { title: "Следить за ценой", ph: "Ссылка на товар", run: async (v) => { const r = await post("/api/sites", { urls: v, mode: "price", browser: false }); if (r.failed.length) throw new Error(r.failed.map((f) => f.error).join("; ")); return r; }, ok: "Слежка добавлена" },
  }[kind];
  const input = cfg.multi ? h("textarea", { placeholder: cfg.ph, rows: 3 }) : h("input", { placeholder: cfg.ph, enterkeyhint: "done" });
  const go = act(async () => { const v = input.value.trim(); if (!v) return; const r = await cfg.run(v); closeSheet(); if (current === "home") show("home"); return r; }, cfg.ok);
  const btn = h("button", { class: "btn primary block", onclick: go }, "Сохранить");
  if (!cfg.multi) input.addEventListener("keydown", (e) => { if (e.key === "Enter") btn.click(); });
  sheet(h("div", { class: "sheet-title" }, cfg.title), input, cfg.hint ? h("div", { class: "dim small" }, cfg.hint) : null, btn);
  setTimeout(() => input.focus(), 60);
}

// 🚀 доска приложений: веб-интерфейсы подключённого и свои ссылки (долгое нажатие на ссылку — удалить)
async function launcherBoard() {
  const box = h("section", { class: "board" });
  let alive = {};
  const dot = (key) => (key in alive && alive[key] != null ? h("span", { class: "live " + (alive[key] ? "on" : "off"), title: alive[key] ? "онлайн" : "не отвечает" }) : null);
  const draw = (st) => {
    const app = (x, key, extra) => h("button", { class: "app" + (x.available === false ? " unavailable" : ""), disabled: x.available === false, title: x.available === false ? T("Настройте безопасный адрес приложения") : undefined, onclick: x.url ? () => openLink(x.url) : null, ...extra }, h("span", { class: "ai" }, x.icon, dot(key)), h("span", { class: "at" }, x.title));
    const link = (x) => { const b = app(x, x.url, { title: x.url }); let t; b.addEventListener("pointerdown", () => { t = setTimeout(() => linkMenu(x, st, draw), 650); });
      ["pointerup", "pointerleave"].forEach((e) => b.addEventListener(e, () => clearTimeout(t))); return b; };
    const add = h("button", { class: "app add", onclick: () => addLink(draw, st) }, h("span", { class: "ai" }, icon("plus")), h("span", { class: "at" }, T("Ссылка")));
    const groups = {};
    st.links.forEach((x) => (groups[x.group || ""] = groups[x.group || ""] || []).push(x));
    const named = Object.keys(groups).filter((g) => g);
    box.replaceChildren(h("h4", {}, T("Приложения")), h("div", { class: "apps" }, ...st.apps.map((x) => app(x, x.id)), ...(groups[""] || []).map(link), (st.apps.length + (groups[""] || []).length) % 4 || !st.apps.length ? add : null),
      ...named.flatMap((g) => [h("h4", { style: "margin-top:14px" }, g), h("div", { class: "apps" }, ...groups[g].map(link))]));
  };
  const st = await get("/api/launcher").catch(() => ({ apps: [], links: [] }));
  draw(st);
  if (st.apps.length || st.links.length) get("/api/launcher/status").then((a) => { alive = a || {}; draw(st); }).catch(() => {});
  return box;
}
// долгое нажатие на свою ссылку: порядок, группа, удалить
function linkMenu(x, st, draw) {
  const send = (body) => act(async () => { const r = await post("/api/launcher", { url: x.url, ...body }); Object.assign(st, r); draw(st); closeSheet(); });
  const groupIn = h("input", { value: x.group || "", placeholder: "Группа, например Дом", maxlength: "24" });
  sheet(h("div", { class: "sheet-title" }, x.icon + " " + x.title), h("div", { class: "dim small" }, x.url),
    h("div", { class: "chips" }, h("button", { class: "btn sm", onclick: send({ op: "move", step: -1 }) }, "Левее"), h("button", { class: "btn sm", onclick: send({ op: "move", step: 1 }) }, "Правее")),
    field("Группа", h("div", { class: "inline" }, groupIn, h("button", { class: "btn", onclick: () => send({ op: "group", group: groupIn.value })() }, "OK")), "Пусто — общая сетка."),
    h("button", { class: "btn block bad", onclick: act(async () => { if (await confirmAsk(`Убрать «${x.title}»?`)) { Object.assign(st, await post("/api/launcher", { op: "remove", url: x.url })); draw(st); closeSheet(); } }) }, "Убрать"));
}
function addLink(draw, st) {
  const title = h("input", { placeholder: "Название", maxlength: "32" }), url = h("input", { placeholder: "https://…", inputmode: "url" }), ic = h("input", { placeholder: "Значок, например 📷", maxlength: "4" });
  const grp = h("input", { placeholder: "Группа (необязательно)", maxlength: "24" });
  sheet(h("div", { class: "sheet-title" }, "Новая ссылка"), title, url, ic, grp,
    h("button", { class: "btn primary block", onclick: act(async () => { Object.assign(st, await post("/api/launcher", { op: "add", title: title.value, url: url.value, icon: ic.value, group: grp.value })); draw(st); $("sheet").hidden = true; }, "Добавлено") }, "Добавить"));
}

// 🧭 начало работы: что ещё не настроено; пропадает, когда всё готово или скрыто
async function setupCard() {
  const st = await get("/api/setup").catch(() => null);
  if (!st || st.hidden || st.done === st.total) return null;
  const box = h("div");
  const open = (x) => (x.panel ? show(x.panel) : sheet(h("div", { class: "sheet-title" }, x.title), h("div", { class: "dim" }, x.hint), h("button", { class: "btn block", onclick: closeSheet }, "Понятно")));
  const rows = st.steps.map((x) => li(x.title, x.done ? null : x.hint, x.done ? h("span", { class: "ok" }, icon("check")) : null, x.done ? null : () => open(x)));
  const hide = h("button", { class: "btn sm", style: "margin-top:8px", onclick: act(async () => { await post("/api/setup", { hidden: true }); box.remove(); }, "Скрыто. Вернуть: /setup в чате") }, T("Скрыть"));
  box.append(group(`${T("Начало работы")}: ${st.done} ${T("из")} ${st.total}`, ...rows), hide);
  return box;
}

// «+» в шапке: одно место, где добавляют новое
const addKinds = () => [has("finance") ? ["spend", "wallet", "Трата"] : null, subOn("notes") ? ["note", "notes", "Заметка"] : null, subOn("reminders") ? ["remind", "bell", "Напоминание"] : null, has("sites") ? ["link", "link", "Слежка"] : null].filter(Boolean);
function openAdd() {
  sheet(h("div", { class: "sheet-title" }, "Добавить"), h("div", { class: "list" }, ...[...addKinds(), ["board", "home", "Ссылка на главную"]].map(([k, ic, t]) =>
    h("button", { class: "li tap", onclick: () => (k === "board" ? addLink(() => show("home"), {}) : quick(k)) }, h("span", { class: "badge-ic" }, icon(ic)), h("div", { class: "grow" }, h("div", { class: "t" }, t))))));
}
async function viewHome(root) {
  const d = await get("/api/home");
  const sv = d.server && !d.server.error ? d.server : null;
  const problems = [];
  let mood = new Date().getHours() < 6 ? "sleep" : "ok";
  if (!sv) { problems.push("Нет данных о сервере"); mood = "lost"; }
  else {
    if (sv.failed.length) problems.push(sv.failed.length === 1 ? `Служба ${sv.failed[0]} не работает` : `Не работают службы: ${sv.failed.length}`);
    if (sv.temp != null && sv.temp >= 80) problems.push(`Жарко: ${Math.round(sv.temp)}°`);
    if (sv.disk != null && sv.disk >= 90) problems.push(`Диск заполнен на ${Math.round(sv.disk)}%`);
    if (sv.cpu != null && sv.cpu >= 90) problems.push(`Процессор занят на ${Math.round(sv.cpu)}%`);
    if (problems.length) mood = sv.failed.length ? "bad" : (sv.temp >= 80 || sv.disk >= 90) ? "hot" : "busy";
  }
  root.append(h("button", { class: "uni " + (MOOD_TONE[mood] || ""), onclick: () => show("server"), "aria-label": "Открыть «Сервер»" }, face(mood),
    h("div", { class: "when" }, greet() + ", " + new Date().toLocaleDateString(LOCALE(), { weekday: "long", day: "numeric", month: "long" })),
    h("h2", {}, problems.length ? problems[0] : T("Всё в порядке")),
    problems.length > 1 ? h("p", {}, problems.slice(1).join(". ") + ".") : null,
    sv ? h("div", { class: "tiles" },
      tile("CPU", sv.cpu, pct(sv.cpu), INK), tile("Память", sv.ram, pct(sv.ram), INK), tile("Диск", sv.disk, pct(sv.disk), INK),
      sv.temp != null ? tile("Темп.", sv.temp, Math.round(sv.temp) + "°", INK) : tile("Службы", sv.failed.length ? 100 : 0, sv.failed.length ? "сбой " + sv.failed.length : "ок", INK)) : null));
  const guide = await setupCard();
  if (guide) root.append(guide);
  // «Сегодня»: одна строка на дело, без отдельного блока под каждое
  const today = [], cost = (v) => h("b", {}, v);
  if (subOn("reminders")) d.reminders.forEach((x) => today.push(li(x.text, fmtDate(x.due_ts) + (x.rule_text ? ", " + x.rule_text : ""), null, () => show("reminders"))));
  const r = d.rate && !d.rate.error ? d.rate : null;
  if (r) today.push(li(`${r.asset} к ${r.fiat}`, "типичная " + num(r.typical, 2) + " " + fiatSign(r.fiat), cost(num(r.best, 2) + " " + fiatSign(r.fiat)), () => show("money")));
  const m = d.money && !d.money.error ? d.money : null;
  if (m) today.push(li("Потрачено в этом месяце", null, cost(cents(m.spent, m.currency)), () => show("money")));
  const st = d.sites && !d.sites.error ? d.sites : null;
  if (st) { st.drops.forEach((x) => today.push(li(x.name, "было " + money(x.was, st.currency), cost(money(x.price, st.currency)), () => show("sites")))); if (st.problems) today.push(li(plural(st.problems, "сайт с ошибкой", "сайта с ошибкой", "сайтов с ошибкой"), "Слежка за ценами", null, () => show("sites"))); }
  const dl = d.downloads && !d.downloads.error ? d.downloads : null;
  if (dl && dl.movies + dl.shows > 0) today.push(li([dl.movies ? plural(dl.movies, "фильм", "фильма", "фильмов") : null, dl.shows ? plural(dl.shows, "сериал", "сериала", "сериалов") : null].filter(Boolean).join(" и ") + " в очереди", "Загрузки", null, () => show("movies")));
  if (today.length) root.append(group("Сегодня", ...today));
  root.append(await launcherBoard());
  if (d.news.length && !OFF.includes("news")) root.append(group("Новости", ...d.news.map((n) => li(n.title, `${n.feed}, ${fmtDate(n.sent_ts)}`, null, /^https?:/.test(n.link || "") ? () => reader(n.link, n.title) : () => show("news"))), li("Все новости", null, null, () => show("news"))));
}


// ---------------------------------------------------------------- ⚙️ НАСТРОЙКИ
const openLink = (u) => { if (!/^https?:\/\//.test(u || "")) return; try { if (tg && tg.openLink) tg.openLink(u); else window.open(u, "_blank", "noopener"); } catch (e) { window.open(u, "_blank", "noopener"); } };
function sw(on, fn) {
  const b = h("button", { class: "sw" + (on ? " on" : ""), role: "switch", "aria-checked": String(!!on) });
  b.addEventListener("click", async () => {
    const next = !b.classList.contains("on"); b.disabled = true; b.classList.toggle("on", next); b.setAttribute("aria-checked", String(next));
    try { await fn(next); haptic("success"); } catch (e) { b.classList.toggle("on", !next); b.setAttribute("aria-checked", String(!next)); haptic("error"); toast(e.message, true); } finally { b.disabled = false; }
  });
  return b;
}
function seg(opts, value, fn) {
  const box = h("div", { class: "seg" });
  for (const [v, label] of opts) {
    const b = h("button", { class: v === value ? "on" : "" }, label);
    b.addEventListener("click", async () => {
      if (b.classList.contains("on")) return;
      const was = [...box.children].find((x) => x.classList.contains("on"));
      [...box.children].forEach((x) => x.classList.remove("on")); b.classList.add("on");
      try { await fn(v); haptic("success"); } catch (e) { b.classList.remove("on"); if (was) was.classList.add("on"); haptic("error"); toast(e.message, true); }
    });
    box.append(b);
  }
  return box;
}
const field = (label, control, hint) => h("div", { class: "field" }, h("div", { class: "fl" }, label), control, hint ? h("div", { class: "dim small" }, hint) : null);
const setRow = (title, sub, control) => h("div", { class: "li" }, h("div", { class: "grow" }, h("div", { class: "t" }, title), sub ? h("div", { class: "s" }, sub) : null), control);

// Категории и источники новостей: один редактор для хозяина и для гостей (отличается только адрес API)
function sourcesEditor(path, st0, hint) {
  const box = h("div", { class: "grid" }), input = h("input", { placeholder: "https://сайт/rss", inputmode: "url", autocapitalize: "off", autocomplete: "off", enterkeyhint: "done" });
  let st = st0;
  const apply = (body, ok) => act(async () => { const r = await post(path, body); st = r; if (body.op === "add") input.value = ""; draw(); return r; }, ok);
  const failedNote = (r) => (r.result && r.result.failed && r.result.failed.length ? "Не открылись: " + r.result.failed.join(", ") : "Готово");
  function draw() {
    const add = h("button", { class: "btn", onclick: apply({ op: "add", get url() { return input.value.trim(); } }, (r) => "Добавлено" + (r.result && r.result.name ? ": " + r.result.name : "")) }, "Добавить");
    input.onkeydown = (e) => { if (e.key === "Enter") add.click(); };
    box.replaceChildren(
      card("Категории", h("div", { class: "chips" }, st.presets.map((p) => h("button", { class: "chip" + (p.active ? " on" : ""), "aria-pressed": String(p.active), onclick: apply({ op: "preset", key: p.key, on: !p.active }, failedNote) }, p.label))),
        h("div", { class: "dim small" }, hint || "Нажмите на категорию, чтобы включить или выключить её набор источников.")),
      card(`Мои источники, ${st.feeds.length} из ${st.max}`,
        ...(st.feeds.length ? st.feeds.map((f) => row(f.name, f.url.replace(/^https?:\/\//, ""), h("button", { class: "btn sm bad", "aria-label": "Убрать " + f.name, onclick: apply({ op: "remove", url: f.url }, "Убрано") }, icon("close")))) : [h("div", { class: "empty" }, "Пока пусто — выберите категорию или добавьте ленту")]),
        h("div", { class: "inline", style: "margin-top:12px" }, input, add),
        h("div", { class: "dim small" }, "Подойдёт ссылка на RSS или Atom ленту сайта.")));
  }
  draw();
  return box;
}

async function viewSettings(root) {
  const facts = {}, go = (k) => li(T(SUBS[k][1]), T(SUBS[k][2]), (facts[k] = h("span", { class: "fact" })), () => show(k));
  const put = (k, v) => { facts[k].textContent = v; };
  root.append(
    OFF.includes("news") ? null : group("Новости", go("mailing"), go("sources")),
    group("Уведомления", go("alerts"), go("limits"), go("rules")),
    group("Приложения и разделы", go("connect"), go("visible"), go("modules")),
    group("Бот", go("general"), go("people"), go("backup"), go("about")));
  if (!OFF.includes("news")) get("/api/settings/news").then((x) => { put("mailing", x.prefs.enabled ? (x.prefs.interval_min < 60 ? x.prefs.interval_min + " мин" : x.prefs.interval_min / 60 + " ч") : "выкл"); put("sources", x.feeds.length); }).catch(() => {});
  get("/api/overview").then((o) => put("alerts", `${o.tasks.filter((t) => t.running).length} из ${o.tasks.length}`)).catch(() => {});
  put("connect", (TILES || []).filter((t) => t.connected).length || "");
}
async function viewMailing(root) {
  const st = await get("/api/settings/news"), p = st.prefs;
  const save = (key) => (v) => post("/api/settings/news", { op: "set", [key]: v });
  const lbl = (m) => (m < 60 ? m + " мин" : m / 60 + " ч");
  root.append(card(null, h("div", { class: "list inner" },
    setRow("Присылать новости", "Бот сам пишет в чат", sw(p.enabled, save("enabled"))),
    setRow("Молчать ночью", `С ${p.quiet_from}:00 до ${p.quiet_to}:00`, sw(p.quiet, save("quiet")))),
    field("Как часто", seg(st.choices.interval.map((m) => [m, lbl(m)]), p.interval_min, save("interval_min"))),
    field("Сколько новостей за раз", seg(st.choices.count.map((n) => [n, String(n)]), p.count, save("count"))),
    field("Сообщения", seg([["day", "Одно за день"], ["new", "Каждый раз новое"]], p.mode, save("mode")))),
  card("Пересказ", h("div", { class: "list inner" },
    setRow("Пересказывать моделью", "Коротко и по-русски", sw(p.retell, save("retell"))),
    setRow("Экономно для сервера", "Модель берётся только за то, что нужно перевести или нечем описать", sw(p.light, save("light"))))));
}
async function viewSources(root) { root.append(sourcesEditor("/api/settings/news", await get("/api/settings/news"))); }
async function viewAlerts(root) {
  const o = await get("/api/overview");
  root.append(card(null, h("div", { class: "list inner" }, ...o.tasks.map((t) => setRow(t.title, t.description, sw(t.running, async (on) => { const r = await post("/api/tasks/toggle", { name: t.name }); if (r.running !== on) throw new Error("Не переключилось"); }))))));
}
async function viewConnect(root) {
  const on = (TILES || []).filter((t) => t.connected), off = (TILES || []).filter((t) => !t.connected);
  if (on.length) root.append(group("Подключены", ...on.map((t) => li(t.title, null, h("span", { class: "ok" }, icon("check"))))));
  if (off.length) root.append(group("Можно подключить", ...off.map((t) => li(t.title, null, null, () => connectSheet(t)))));
  root.append(group("Нет в списке?", li("Каталог", SUBS.community[2], null, () => show("community"))));
}
async function viewGeneral(root) { root.append(await generalCard(["Общие", "Погода"])); }
async function viewLimits(root) { root.append(await generalCard(["Алерты"], true)); }
async function viewVisible(root) { root.append(await modulesCard()); }
async function viewAbout(root) {
  const u = await get("/api/update");
  root.append(card(null, row("Версия", null, h("b", {}, u.version)),
    u.unavailable ? row("Автообновление", "Не работает: " + u.unavailable) : setRow("Обновляться самому", "Новая версия ставится ночью, при сбое вернётся прежняя", sw(u.auto, (v) => post("/api/update", { auto: v }))), h("div", { class: "dim small" }, "Обновление: кнопка в сообщении о новой версии, /update в чате или sudo uni-update на сервере.")),
    fold("Чем вы пользуетесь", () => get("/api/usage"), (items) => ({ sum: items.length ? items[0].label : "пока пусто", body: items.map((u) => row(u.label, null, h("b", {}, u.count))) })));
}

// ⚙️ общие настройки: часовой пояс, валюта, погода, пороги алертов, бэкап; .env главнее
async function generalCard(only, bare) {
  const box = h("div");
  const draw = (st) => {
    const groups = {};
    st.items.filter((x) => only.includes(x.group)).forEach((x) => (groups[x.group] = groups[x.group] || []).push(x));
    const shown = (x) => (x.value == null || x.value === "" ? "не задано" : String(x.value));
    const rowFor = (x) => x.source === "env"
      ? li(x.title, "Задано на сервере в .env", h("span", { class: "dim" }, shown(x)))
      : li(x.title, x.source === "panel" ? "Изменено в панели" : x.hint || null, h("b", {}, shown(x)), () => edit(x));
    const edit = (x) => {
      const input = h("input", { value: x.value == null ? "" : String(x.value), inputmode: x.kind === "text" ? "text" : "decimal", autocomplete: "off" });
      const send = (op) => act(async () => { draw(await post("/api/settings/general", { op, name: x.name, value: input.value })); closeSheet(); }, "Сохранено");
      sheet(h("div", { class: "sheet-title" }, x.title), x.hint ? h("div", { class: "dim small" }, x.hint) : null, input,
        h("button", { class: "btn primary block", onclick: send("set") }, "Сохранить"),
        x.source === "panel" ? h("button", { class: "btn block", onclick: send("reset") }, "Вернуть по умолчанию") : null);
      setTimeout(() => input.focus(), 60);
    };
    const restart = st.pending ? h("div", { class: "card note" }, h("span", {}, "Изменения применятся после перезапуска бота. "),
      h("button", { class: "btn sm primary", onclick: act(async () => { await post("/api/settings/general", { op: "restart" }); box.replaceChildren(card(null, h("div", { class: "dim" }, "Перезапускаюсь… Обновите панель через полминуты."))); }, "Перезапуск") }, "Перезапустить")) : null;
    box.replaceChildren(...[restart, ...Object.entries(groups).map(([g, items]) => group(bare === true ? null : bare || g, ...items.map(rowFor)))].filter(Boolean));
  };
  draw(await get("/api/settings/general"));
  return box;
}

// 🧱 модули: выключить плитку, не теряя настроек; 🔧 перезапуск упавших фоновых задач
async function modulesCard() {
  const st = await get("/api/modules"), box = h("div");
  const draw = (s) => {
    const rows = s.items.length
      ? s.items.map((m) => setRow(m.title, m.on ? (m.kind === "section" ? "Раздел включён" : "Работает") : "Выключен, настройки сохранены", sw(m.on, async (v) => { const r = await post("/api/modules", { id: m.id, on: v }); OFF = r.hidden || []; draw(r); })))
      : [h("div", { class: "empty" }, "Пока ничего не подключено.")];
    const fix = s.broken.length
      ? [h("div", { class: "dim small", style: "margin-top:12px" }, "Остановлены после падений: " + s.broken.map((b) => b.title).join(", ")),
         h("button", { class: "btn", style: "margin-top:8px", onclick: act(async () => draw(await post("/api/repair", {})), "Перезапущено") }, "Починить")]
      : [];
    box.replaceChildren(card(null, h("div", { class: "list inner" }, ...rows), ...fix));
  };
  draw(st);
  return box;
}

// 🛠 ремонт сервера: выключен, пока не включён в .env на сервере; каждое действие — по PIN
async function repairCard() {
  const st = await get("/api/server-repair"), box = h("div");
  const draw = (s) => {
    if (!s.enabled) { box.replaceChildren(card("Ремонт сервера", h("div", { class: "dim small" }, "Выключен. Включается только на сервере: REPAIR_ENABLED=true и REPAIR_PIN в .env."))); return; }
    const pin = h("input", { type: "password", inputmode: "numeric", placeholder: "PIN", maxlength: "12", autocomplete: "off" });
    const run = (a) => act(async () => {
      if (a.danger && !(await confirmAsk(a.title + "?"))) return;
      const r = await post("/api/server-repair", { action: a.id, pin: pin.value }); pin.value = "";
      draw(r); if (!r.ok) throw new Error(r.detail); toast(r.detail);
    });
    box.replaceChildren(card("Ремонт сервера", pin,
      h("div", { class: "chips" }, ...s.actions.map((a) => h("button", { class: "btn sm" + (a.danger ? " bad" : ""), onclick: run(a) }, a.title))),
      s.locked ? h("div", { class: "bad small" }, `Закрыто на ${Math.ceil(s.locked / 60)} мин после неверных PIN`) : null,
      s.history.length ? h("div", { class: "list inner" }, ...s.history.map((x) => row([h("span", { class: "dot " + (x.ok ? "ok" : "bad") }), x.action], x.detail))) : null));
  };
  draw(st);
  return box;
}

async function viewMySettings(root) {
  const st = await get("/api/me/settings"), box = h("div", { class: "grid" });
  const nick = h("input", { value: st.nick, placeholder: "Как к вам обращаться", maxlength: "32", autocomplete: "off" });
  const saveNick = act(async () => { await post("/api/me/settings", { op: "set", nick: nick.value }); $("host").textContent = nick.value.trim() || $("host").textContent; }, "Сохранено");
  nick.addEventListener("keydown", (e) => { if (e.key === "Enter") nick.nextSibling.click(); });
  box.append(card("Профиль", field("Имя", h("div", { class: "inline" }, nick, h("button", { class: "btn", onclick: saveNick }, "Сохранить")), "Так я буду к вам обращаться на главной.")));
  if (st.news) {
    box.append(card("Новости", field("Сколько показывать", seg(st.count_choices.map((n) => [n, String(n)]), st.count, (v) => post("/api/me/settings", { op: "set", count: v })))),
      sourcesEditor("/api/me/settings", st, "Выберите категории или добавьте свои ленты. Пока ничего не выбрано, показываю общую ленту."));
  }
  root.append(box);
}

// ---------------------------------------------------------------- 🏠 ГЛАВНАЯ ДЛЯ ГОСТЯ: всё, что включено, на одном экране
async function viewGuestHome(root) {
  const me = await get("/api/me"), f = new Set(me.features);
  const ask = (k, path) => (f.has(k) ? get(path) : Promise.resolve(null));
  const [rem, notes, p2p, news] = await Promise.allSettled([ask("reminders", "/api/reminders"), ask("notes", "/api/notes"), ask("p2p", "/api/p2p"), ask("news", "/api/news")]);
  const val = (r) => (r.status === "fulfilled" ? r.value : null);
  const bits = [];
  if (val(rem)) bits.push(val(rem).length ? `Ближайшее напоминание: ${val(rem)[0].text}.` : "Напоминаний нет.");
  if (val(notes)) bits.push(`Заметок: ${val(notes).length}.`);
  root.append(h("header", { class: "uni" }, face("ok"),
    h("div", { class: "when" }, greet() + ", " + new Date().toLocaleDateString(LOCALE(), { weekday: "long", day: "numeric", month: "long" })),
    h("h2", {}, me.name ? "Привет, " + me.name : "Привет"),
    bits.length ? h("p", {}, bits.join(" ")) : null));
  const pills = [f.has("notes") ? ["note", "notes", "Заметка"] : null, f.has("reminders") ? ["remind", "bell", "Напоминание"] : null].filter(Boolean);
  if (pills.length) root.append(h("div", { class: "quick" }, ...pills.map(([k, ic, t]) => h("button", { class: "pill", onclick: () => quick(k) }, icon(ic), t))));
  const trash = (path, id) => h("button", { class: "btn sm bad", "aria-label": "Удалить", onclick: act(async () => { await del(path + id); show("home"); }) }, icon("close"));
  if (f.has("reminders")) {
    const items = val(rem);
    root.append(items === null ? errCard("Напоминания", { error: rem.reason && rem.reason.message }) : group("Напоминания", ...(items.length ? items.map((x) => li(x.text, fmtDate(x.due_ts) + (x.rule_text ? ", " + x.rule_text : ""), trash("/api/reminders/", x.id))) : [li("Напоминаний нет", "Добавьте первое кнопкой выше")])));
  }
  if (f.has("notes")) {
    const items = val(notes);
    if (items === null) root.append(errCard("Заметки", { error: notes.reason && notes.reason.message }));
    else {
      const mk = (x) => li(x.text, fmtDate(x.ts), trash("/api/notes/", x.id));
      const list = h("div", { class: "list" }, ...(items.length ? items.slice(0, 5).map(mk) : [li("Заметок нет", "Добавьте первую кнопкой выше")]));
      if (items.length > 5) { const more = li(`Показать все (${items.length})`, null, null, () => { more.remove(); list.append(...items.slice(5).map(mk)); }); list.append(more); }
      root.append(h("section", { class: "grp" }, h("h4", {}, "Заметки"), list));
    }
  }
  if (f.has("p2p") && val(p2p)) root.append(p2pCard(val(p2p)));
  if (f.has("news")) {
    const items = val(news);
    root.append(items === null ? errCard("Новости", { error: news.reason && news.reason.message }) : group("Новости", ...(items.length ? items.slice(0, 6).map((n) => li(n.title, [n.feed, n.sent_ts ? fmtDate(n.sent_ts) : ""].filter(Boolean).join(", "), null, /^https?:\/\//.test(n.link || "") ? () => reader(n.link, n.title) : null)) : [li("Пока ничего нет", "Выберите категории в настройках")])));
  }
  if (!f.size) root.append(card("Пока пусто", h("div", { class: "dim" }, "Хозяин ещё не включил вам ни одной функции.")));
  if (f.has("tools")) root.append(group(null, li("Конвертер файлов", "Пришлите боту файл — предложу, во что его превратить", null, () => { try { tg.close(); } catch (e) {} })));
  root.append(group(null, li("Мои настройки", f.has("news") ? "Имя и источники новостей" : "Как к вам обращаться", null, () => show("home/settings"))));
}

// ---------------------------------------------------------------- ещё: список разделов
async function viewAI(root) { root.append(chatCard()); }
async function viewBackupPage(root) {
  root.append(await section("Копии", () => get("/api/backup"), (d) => [d.status && d.status.ok === false ? h("div", { class: "bad" }, "" + d.status.error) : null,
    ...(d.items.length ? d.items.map((b) => row(fmtDate(b.ts), null, h("span", { class: "dim" }, fmtBytes(b.size)))) : [h("div", { class: "empty" }, "Копий пока нет")]),
    h("button", { class: "btn", style: "margin-top:12px", onclick: act(async () => { await post("/api/backup/now"); show("backup"); }, "Копия сохранена") }, "Сохранить сейчас"),
    h("div", { class: "dim small", style: "margin-top:10px" }, "Восстановить копию можно в чате: Настройки, затем Бэкап.")]), await generalCard(["Бэкап"], "Расписание"));
}
// 🏠 Home Assistant: свет, розетки и сцены — касанием, датчики — значением
async function viewHome2(root) {
  const box = h("div");
  const names = { light: "Свет", switch: "Розетки и выключатели", input_boolean: "Переключатели", fan: "Вентиляторы", scene: "Сцены", script: "Скрипты", climate: "Климат", cover: "Шторы и ворота", lock: "Замки", sensor: "Датчики", binary_sensor: "Датчики" };
  const draw = (items) => {
    const groups = {};
    items.forEach((e) => (groups[names[e.domain] || e.domain] = groups[names[e.domain] || e.domain] || []).push(e));
    box.replaceChildren(...Object.entries(groups).map(([g, list]) => group(g, ...list.map((e) =>
      e.can === "toggle" ? setRow(e.name, null, sw(e.on, async () => { const r = await post("/api/hass", { id: e.id }); e.state = r.state; e.on = r.state === "on"; }))
      : e.can === "run" ? li(e.name, null, h("button", { class: "btn sm", onclick: act(() => post("/api/hass", { id: e.id }), "Запущено") }, icon("play")))
      : li(e.name, null, h("b", {}, e.state + (e.unit ? " " + e.unit : "")))))));
    if (!items.length) box.replaceChildren(card(null, h("div", { class: "empty" }, "Home Assistant не вернул устройств.")));
  };
  draw((await get("/api/hass")).items);
  root.append(box);
}

// ⚡ сценарии «если, то»
async function viewRules(root) {
  const box = h("div");
  const draw = (st) => box.replaceChildren(
    st.items.length ? group(null, ...st.items.map((r) => setRow(r.text, `не чаще раза в ${r.cooldown} мин`, h("div", { class: "inline" },
      sw(r.on, async () => draw(await post("/api/rules", { op: "toggle", id: r.id }))),
      h("button", { class: "btn sm bad", onclick: act(async () => draw(await post("/api/rules", { op: "remove", id: r.id })), "Удалено") }, icon("close")))))) : card(null, h("div", { class: "empty" }, "Сценариев пока нет. Например: «Если диск выше 90 → написать мне» или «Если контейнер jellyfin не работает → перезапустить его».")),
    h("button", { class: "btn primary block", onclick: () => addRule(st, draw) }, "Новый сценарий"));
  draw(await get("/api/rules"));
  root.append(box);
}
function addRule(st, draw) {
  const sel = (obj) => h("select", {}, ...Object.entries(obj).map(([k, v]) => h("option", { value: k }, v)));
  const when = sel(st.when), then = sel(st.then);
  const value = h("input", { placeholder: "Порог, например 90", inputmode: "decimal" }), target = h("input", { placeholder: "Имя службы или контейнера" });
  const thenTarget = h("input", { placeholder: "Что перезапустить (пусто — то же)" }), cooldown = h("input", { value: "30", inputmode: "numeric" });
  const sync = () => { const num = st.numeric.includes(when.value); value.hidden = !num; target.hidden = num; thenTarget.hidden = then.value === "notify"; };
  when.addEventListener("change", sync); then.addEventListener("change", sync); sync();
  sheet(h("div", { class: "sheet-title" }, "Новый сценарий"), field("Если", when), value, target, field("То", then), thenTarget,
    st.restartable.length ? h("div", { class: "dim small" }, "Службы, которые можно перезапускать: " + st.restartable.join(", ")) : null,
    field("Не чаще раза в, мин", cooldown),
    h("button", { class: "btn primary block", onclick: act(async () => { draw(await post("/api/rules", { op: "add", when: when.value, value: value.value, target: target.value, then: then.value, then_target: thenTarget.value, cooldown: Number(cooldown.value) || 30 })); closeSheet(); }, "Сохранено") }, "Сохранить"));
}

// 🛰 другие машины: метрики агентов и копии бэкапов
async function viewServers(root) {
  const box = h("div");
  const draw = (st) => {
    const cards = st.items.map((a) => card([h("span", { class: "dot " + (a.ok ? "ok" : "bad") }), a.name],
      a.ok ? h("div", { class: "tiles mini" }, tile("CPU", a.m.cpu, pct(a.m.cpu)), tile("Память", a.m.ram, pct(a.m.ram)), tile("Диск", a.m.disk, pct(a.m.disk)),
        a.m.temp != null ? tile("Темп.", a.m.temp, Math.round(a.m.temp) + "°", `var(--${sev(a.m.temp, 70, 85)})`) : tile("Работает", 0, fmtDur(a.m.uptime)))
        : h("div", { class: "bad small" }, a.error),
      h("div", { class: "list inner" }, setRow("Хранить копии бэкапов", st.pushed[a.name] ? "Последняя: " + st.pushed[a.name] : "Свежий бэкап отправляется сюда сам", sw(a.backups, async (v) => draw(await post("/api/servers", { op: "backups", name: a.name, on: v }))))),
      h("button", { class: "btn sm bad", style: "margin-top:8px", onclick: act(async () => { if (await confirmAsk(`Убрать ${a.name}?`)) draw(await post("/api/servers", { op: "remove", name: a.name })); }) }, "Убрать")));
    box.replaceChildren(...cards, st.items.length ? null : card(null, h("div", { class: "empty" }, "Других машин пока нет.")),
      h("button", { class: "btn primary block", onclick: () => addServer(draw) }, "Добавить машину"));
  };
  draw(await get("/api/servers"));
  root.append(box);
}
function addServer(draw) {
  const name = h("input", { placeholder: "Имя, например NAS", maxlength: "32" }), url = h("input", { placeholder: "http://nas:8099", inputmode: "url" }), token = h("input", { placeholder: "Токен агента", autocomplete: "off" });
  sheet(h("div", { class: "sheet-title" }, "Новая машина"),
    h("div", { class: "dim small" }, "На той машине: распакуйте архив UNI и запустите агента (README → «Другие машины»)."), name, url, token,
    h("button", { class: "btn primary block", onclick: act(async () => { draw(await post("/api/servers", { op: "add", name: name.value, url: url.value, token: token.value })); closeSheet(); }, "Подключено") }, "Проверить и добавить"));
}

// 👪 люди: заявки, роли и права гостей
async function viewPeople(root) {
  const box = h("div");
  const send = (body) => async () => draw(await post("/api/people", body));
  const draw = (st) => {
    if (!st.enabled) { box.replaceChildren(card(null, h("div", { class: "dim" }, "Доступ для других выключен: GUESTS_ENABLED=false в .env."))); return; }
    if (!st.people.length) { box.replaceChildren(card(null, h("div", { class: "empty" }, "Пока никого. Человек пишет боту /start, заявка появится здесь."))); return; }
    box.replaceChildren(...st.people.map((p) => card(p.icon + " " + p.name,
      p.status === "pending" ? h("div", { class: "chips" }, h("button", { class: "btn sm primary", onclick: act(send({ id: p.id, op: "approve" }), "Принят") }, "Принять"), h("button", { class: "btn sm bad", onclick: act(send({ id: p.id, op: "block" }), "Заблокирован") }, "Отклонить")) : null,
      p.status === "approved" ? h("div", { class: "chips" }, ...st.roles.map((r) => h("button", { class: "btn sm" + (p.role === r.id ? " primary" : ""), onclick: act(send({ id: p.id, op: "role", role: r.id }), r.title) }, r.title))) : null,
      p.status === "approved" ? h("div", { class: "list inner" }, ...st.features.map((f) => setRow(f.title, null, sw(p.perms.includes(f.id), send({ id: p.id, op: "toggle", feature: f.id }))))) : null,
      h("div", { class: "chips", style: "margin-top:8px" },
        p.status === "approved" ? h("button", { class: "btn sm bad", onclick: act(send({ id: p.id, op: "block" }), "Заблокирован") }, "Заблокировать") : null,
        p.status === "blocked" ? h("button", { class: "btn sm", onclick: act(send({ id: p.id, op: "approve" }), "Разблокирован") }, "Разблокировать") : null,
        h("button", { class: "btn sm", onclick: act(async () => { if (await confirmAsk(`Удалить ${p.name}?`)) await send({ id: p.id, op: "remove" })(); }) }, "Удалить")))));
  };
  draw(await get("/api/people"));
  root.append(box);
}

// 🌍 каталог сообщества: шаблоны приложений; найденные контейнеры — сверху, добавление на доску одним касанием
// 🧩 10.0: внешние модули (STATE_DIR/modules) — права видны до включения, код грузится после перезапуска
async function viewModules(root) {
  const box = h("div");
  root.append(box);
  const restart = h("button", { class: "btn primary block", onclick: act(async () => { await post("/api/plugins", { op: "restart" }); }, "Перезапускаю…") }, "Перезапустить бота, чтобы применить");
  function draw(d) {
    const items = d.items.map((m) => card(null,
      row([m.name, " ", h("span", { class: "dim" }, m.version)], m.description || m.commands.map((c) => "/" + c.command).join(" "),
        sw(m.enabled, async (on) => { if (on && m.permissions.length && !(await confirmAsk("Модуль «" + m.name + "» получит права: " + m.permissions.map((p) => p.text).join(", ") + ". Код модуля работает внутри бота, включайте только то, чему доверяете. Включить?"))) throw new Error("Отменено"); const r = await post("/api/plugins", { id: m.id, on }); draw(r); box.prepend(restart); })),
      m.permissions.length ? h("div", { class: "dim" }, "Права: " + m.permissions.map((p) => p.text).join(", ")) : null,
      m.error ? h("div", { class: "bad" }, m.error) : m.enabled && !m.loaded ? h("div", { class: "dim" }, "Включится после перезапуска") : m.loaded ? h("div", { class: "dim" }, "Работает") : null));
    box.replaceChildren(...(items.length ? items : [card(null, h("div", { class: "dim" }, "Модулей пока нет. Положите папку модуля (module.json и module.py) в " + d.dir + " и откройте этот экран снова. Пример — docs/MODULES.md."))]));
  }
  try { draw(await get("/api/plugins")); } catch (e) { box.replaceChildren(failure(e)); }
}

async function viewCommunity(root) {
  const box = h("div");
  const draw = (st) => box.replaceChildren(
    h("div", { class: "dim small", style: "margin:0 4px 10px" }, "Найденные на сервере приложения — сверху. Нет нужного? Шаблоны присылают в catalog/apps.json на GitHub."),
    group(null, ...st.items.map((x) => li(x.icon + "  " + x.title, (x.found ? "Найдено на сервере. " : "") + x.about, x.added ? h("span", { class: "dim" }, "на доске") : null,
      x.added ? null : () => addFrom(x, draw)))));
  draw(await get("/api/community"));
  root.append(box);
}
function addFrom(x, draw) {
  const url = h("input", { value: x.url || "", placeholder: "http://адрес:порт", inputmode: "url" });
  sheet(h("div", { class: "sheet-title" }, x.icon + " " + x.title), h("div", { class: "dim small" }, x.found ? "Нашёл контейнер, адрес подставлен." : "Контейнер не найден: впишите адрес сами."), url,
    h("button", { class: "btn primary block", onclick: act(async () => { draw(await post("/api/community", { id: x.id, url: url.value })); closeSheet(); }, "На доске") }, "Добавить на доску"));
}

async function viewTools(root) {
  const d = await get("/api/tools");
  root.append(card("Как пользоваться",
    h("div", {}, "Пришлите боту в чате файл — он предложит, во что его превратить. Ничего открывать в панели не нужно."),
    h("div", { class: "dim small" }, "Файлы до 20 МБ. Фото лучше слать «как файл», чтобы не терять качество."),
    h("button", { class: "btn", onclick: () => { try { tg.close(); } catch (e) {} } }, "Перейти в чат")));
  root.append(group("Что умею", ...d.kinds.map((k) => li(k.title, k.ops.length ? k.ops.join(", ") : "на этом сервере пока нечего предложить"))));
  root.append(group("Сборка и скачивание", li("Собрать PDF", "Из нескольких фото и PDF, кнопка в меню «Инструменты»"), li("Скачать по ссылке", d.download ? "Звук или видео до 50 МБ" : "Не установлен yt-dlp")));
  root.append(group("Что установлено", ...d.caps.map((c) => li(c.name, c.what, h("b", { class: c.ok ? "ok" : "dim" }, c.ok ? "есть" : "нет")))));
  if (d.hint) root.append(card("Как поставить недостающее", h("code", { class: "mono" }, d.hint), h("div", { class: "dim small" }, "Выполните на сервере, потом откройте /doctor в боте.")));
}
// ключ: [значок, название, пояснение, экран, где лежит, слова для поиска]
const SUBS = {
  news: ["news", "Новости", "Что приходило в последние дни", viewNews, "all", "лента rss статьи"],
  money: ["wallet", "Деньги", "Курс P2P, траты и счета", viewMoney, "all", "p2p курс usdt гривна binance финансы бюджет расходы"],
  reminders: ["bell", "Напоминания", "Разовые и повторяющиеся", viewReminders, "all", "будильник дела"],
  notes: ["notes", "Заметки", "Быстрые записи", viewNotes, "all", "записать"],
  ai: ["spark", "Спросить ИИ", "Локальная модель на сервере", viewAI, "all", "чат модель ollama вопрос ассистент"],
  tools: ["tools", "Инструменты", "Конвертер файлов и PDF", viewTools, "all", "конвертер скачать видео фото pdf"],
  movies: ["film", "Кино и сериалы", "Поиск и загрузки", viewMovies, "all", "radarr sonarr фильм торрент"],
  sites: ["search", "Слежка за ценами", "Цены и изменения на страницах", viewSites, "all", "сайты olx rozetka цена"],
  house: ["home", "Дом", "Свет, розетки, датчики", viewHome2, "all", "home assistant свет"],
  containers: ["server", "Контейнеры", "Состояние, журнал, перезапуск", viewContainers, "server", "docker докер логи"],
  srvapps: ["server", "Приложения", "AdGuard, скорость интернета, Tailscale", viewSrvApps, "server", "adguard speedtest замер скорость интернет tailscale реклама qbittorrent jellyfin"],
  services: ["server", "Службы", "Системные службы Linux", viewServices, "server", "systemd ollama ssh перезапуск"],
  processes: ["server", "Процессы", "Кто занимает память", viewProcesses, "server", "тормозит память cpu топ"],
  charts: ["server", "Графики и отчёт", "Нагрузка и температура за любой срок", viewCharts, "server", "история статистика неделя месяц температура"],
  logs: ["log", "Журналы", "Последние строки любой службы", viewLogs, "server", "логи ошибки"],
  power: ["server", "Питание и ремонт", "Перезагрузить, выключить, починить", viewPower, "server", "перезагрузка выключить reboot pin"],
  servers: ["server", "Другие машины", "NAS или Raspberry Pi через агента", viewServers, "server", "агент nas"],
  mailing: ["news", "Рассылка", "Как часто, сколько, пересказ", viewMailing, "settings", "новости расписание тихие часы ночь пересказ экономно формат"],
  sources: ["news", "Источники", "Категории и свои ленты", viewSources, "settings", "новости rss подборки сайты ленты"],
  alerts: ["bell", "Что присылать", "Включить или выключить каждое сообщение", viewAlerts, "settings", "уведомления алерты фоновые задачи ssh docker погода игры"],
  limits: ["bell", "Пороги тревог", "Процессор, память, диск, температура", viewLimits, "settings", "алерты процент градусы"],
  rules: ["spark", "Сценарии", "Если что-то случилось, сделать само", viewRules, "settings", "автоматизация правило"],
  connect: ["link", "Подключения", "Приложения, с которыми работает бот", viewConnect, "settings", "подключить jellyfin radarr adguard home assistant ключ"],
  visible: ["gear", "Показать и скрыть", "Лишнее пропадёт из меню и панели", viewVisible, "settings", "модули разделы выключить убрать"],
  modules: ["tools", "Свои модули", "Дополнения с командами и задачами", viewModules, "settings", "плагины расширения"],
  community: ["search", "Каталог", "Immich, Portainer и другие: ярлык на главную", viewCommunity, "connect", "сообщество ярлык"],
  general: ["gear", "Общие", "Язык, часовой пояс, валюта, погода", viewGeneral, "settings", "город координаты курсы язык"],
  people: ["user", "Люди", "Кого пустить и что им можно", viewPeople, "settings", "гости доступ друзья роли права"],
  backup: ["save", "Бэкап", "Копии данных бота", viewBackupPage, "settings", "восстановить резервная копия"],
  about: ["gear", "О боте", "Версия и автообновление", viewAbout, "settings", "обновление версия автообновление обновляться"],
};
const SUB_TILE = { movies: "movies", sites: "sites", house: "home", containers: "docker" };
let OFF = []; // 🧱 выключенные разделы (news, ai, tools…)
const subOn = (k) => !OFF.includes(k) && (k !== "money" || has("finance") || has("p2p")) && (!SUB_TILE[k] || has(SUB_TILE[k]));
function connectSheet(t) {
  sheet(h("div", { class: "sheet-title" }, t.icon + " " + t.title),
    h("div", {}, "Проще всего из чата: напишите боту /connect. Я сам найду контейнер, спрошу адрес и ключ и проверю связь."),
    h("div", { class: "dim small" }, "Нет приложения? В чате: Приложения → Каталог поставит его из бота."),
    h("div", { class: "dim small", style: "margin-top:10px" }, "Или вручную на сервере в .env, потом перезапуск бота:"),
    h("pre", { class: "log" }, t.needs.map((k) => k + "=…").join("\n")),
    h("button", { class: "btn block", onclick: closeSheet }, "Понятно"));
}
// «Разделы»: то, чем пользуются каждый день; под названием — свежий факт, если он есть
async function viewAll(root) {
  const facts = {};
  root.append(h("div", { class: "rooms" }, ...Object.keys(SUBS).filter((k) => SUBS[k][4] === "all" && subOn(k)).map((k) =>
    h("button", { class: "room", onclick: () => show(k) }, icon(SUBS[k][0]), h("span", { class: "t" }, T(titleOf(k))), (facts[k] = h("span", { class: "s" }, T(SUBS[k][2])))))));
  const put = (k, v) => { if (facts[k] && v) facts[k].textContent = v; };
  get("/api/home").then((d) => {
    if (d.rate && !d.rate.error) put("money", `${d.rate.asset} ${num(d.rate.best, 2)} ${fiatSign(d.rate.fiat)}`);
    if (d.reminders.length) put("reminders", d.reminders[0].text);
    if (d.news.length) put("news", "Последняя " + fmtAgo(d.news[0].sent_ts));
    if (d.sites && !d.sites.error) put("sites", "Слежек: " + d.sites.total);
  }).catch(() => {});
}
const titleOf = (k) => (k === "money" && !has("finance") ? "Курс P2P" : SUBS[k][1]);

// 🔍 поиск по панели: экраны и отдельные настройки, русскими словами
const EXTRA = [["Тихие часы", "mailing", "ночь ночью не беспокоить молчать"], ["Часовой пояс", "general"], ["Язык", "general"], ["Валюта", "general"], ["Погода и город", "general"], ["Скорость интернета", "srvapps", "speedtest замер"], ["Блокировка рекламы", "srvapps", "adguard"], ["Перезагрузить сервер", "power"], ["Температура за неделю", "charts"], ["Время бэкапа", "backup"]];
function openSearch() {
  const place = (k) => { const up = SUBS[k][4]; return T((TABS.find((t) => t[0] === up) || [0, 0, SUBS[up] ? SUBS[up][1] : ""])[2]); };
  const items = [...Object.keys(SUBS).filter(subOn).map((k) => ({ k, t: titleOf(k), s: place(k), w: SUBS[k][2] + " " + SUBS[k][5] })), ...EXTRA.filter(([, k]) => subOn(k)).map(([t, k, w]) => ({ k, t, s: `${place(k)}, ${T(titleOf(k))}`, w: w || "" }))];
  const input = h("input", { placeholder: "Например: тихие часы", enterkeyhint: "go", autocomplete: "off", "aria-label": "Поиск по панели" }), out = h("div", { class: "list found" });
  let found = [];
  const draw = () => {
    const q = input.value.toLowerCase().replace(/ё/g, "е").split(/\s+/).filter(Boolean), clean = (v) => v.toLowerCase().replace(/ё/g, "е");
    const rank = (i) => (clean(T(i.t)).startsWith(q[0]) ? 0 : clean(T(i.t)).includes(q[0]) ? 1 : 2);
    found = q.length ? items.filter((i) => q.every((x) => clean(`${T(i.t)} ${i.t} ${i.w}`).includes(x))).sort((a, b) => rank(a) - rank(b)).slice(0, 12) : [];
    out.replaceChildren(...(found.length ? found.map((i) => li(T(i.t), i.s, null, () => show(i.k))) : [h("div", { class: "empty" }, q.length ? "Не нашлось. Попробуйте другое слово." : "Введите, что нужно найти или настроить.")]));
  };
  input.addEventListener("input", draw); input.addEventListener("keydown", (e) => { if (e.key === "Enter" && found[0]) show(found[0].k); });
  draw(); sheet(h("div", { class: "sheet-title" }, "Поиск"), input, out); setTimeout(() => input.focus(), 60);
}

// ---------------------------------------------------------------- маршрутизация
async function viewP2P(root) { root.append(await section(null, () => get("/api/p2p"), (d) => [p2pCard(d)])); }
async function viewNotes(root) { root.append(await notesCard(true)); }
async function viewReminders(root) { root.append(await remindersCard(true)); }
const GUEST_SUBS = { settings: ["gear", "Настройки", "", viewMySettings] };
let TABS = [["home", "home", "Главная", viewHome], ["all", "grid", "Разделы", viewAll], ["server", "server", "Сервер", viewServer], ["settings", "gear", "Настройки", viewSettings]];
let current = "", currentSub = "", parentKey = "";
// Экран находится по последнему слову адреса, поэтому старые ссылки (#money, #more/notes) тоже открываются
async function show(name) {
  const key = String(name || "").split("/").pop(), subs = IS_GUEST ? GUEST_SUBS : SUBS;
  const sub = subs[key] && (IS_GUEST || subOn(key)) ? subs[key] : null;
  let up = sub ? (IS_GUEST ? "home" : sub[4]) : ""; parentKey = up;
  while (up && SUBS[up] && !TABS.some((t) => t[0] === up)) up = SUBS[up][4];
  const tab = TABS.find((t) => t[0] === (sub ? up : key === "more" ? "all" : key)) || TABS[0];
  current = tab[0]; currentSub = sub ? key : ""; clearTimers(); closeSheet(); if (!IS_GUEST) $("host").textContent = "";
  $("title").textContent = T(sub ? (IS_GUEST ? sub[1] : titleOf(key)) : tab[2]);
  history.replaceState(null, "", "#" + (currentSub || current));
  $("tabs").replaceChildren(...TABS.map((t) => h("button", { class: "tab" + (t[0] === current ? " on" : ""), onclick: () => show(t[0]) }, icon(t[1]), T(t[2]))));
  try { if (tg && tg.BackButton) { if (sub) tg.BackButton.show(); else tg.BackButton.hide(); } } catch (e) {}
  const root = $("view"); root.replaceChildren(loading());
  const mine = current + "/" + currentSub; const holder = h("div", { class: "grid" });
  if (sub) holder.append(h("button", { class: "crumb", onclick: () => show(parentKey) }, icon("back"), T((TABS.find((t) => t[0] === parentKey) || [0, 0, SUBS[parentKey] ? SUBS[parentKey][1] : ""])[2])));
  try { await (sub ? sub[3] : tab[3])(holder); } catch (e) { holder.replaceChildren(failure(e)); }
  if (mine === current + "/" + currentSub) root.replaceChildren(holder);
  window.scrollTo(0, 0);
}
let IS_GUEST = false;
$("bell").prepend(icon("bell")); $("find").append(icon("search")); $("add").append(icon("plus"));
$("find").addEventListener("click", openSearch); $("add").addEventListener("click", openAdd);
try { if (tg && tg.BackButton) tg.BackButton.onClick(() => { if (!$("sheet").hidden) closeSheet(); else if (currentSub) show(parentKey); }); } catch (e) {}
// 🔔 центр уведомлений: сообщения фоновых задач, которые бот присылал в чат
const fmtWhen = (ts) => new Date(ts * 1000).toLocaleString("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
function bellCount(n) { const b = $("bell-n"); b.hidden = !n; b.textContent = n > 99 ? "99+" : String(n); }
async function openInbox() {
  const st = await get("/api/inbox");
  const items = st.items.length
    ? st.items.map((i) => h("div", { class: "note-i" + (i.unread ? " new" : "") + (i.critical ? " crit" : "") }, h("div", { class: "dim small" }, (i.critical ? "" : "") + fmtWhen(i.ts)), h("div", { class: "nt" }, i.text)))
    : [h("div", { class: "empty" }, "Пока тихо: здесь появятся уведомления фоновых задач.")];
  sheet(h("div", { class: "sheet-title" }, "Уведомления"), h("div", { class: "list inner inbox" }, ...items),
    st.items.length ? h("button", { class: "btn sm bad", onclick: act(async () => { await post("/api/inbox", { op: "clear" }); $("sheet").hidden = true; bellCount(0); }, "Очищено") }, "Очистить") : null);
  if (st.unread) { await post("/api/inbox", { op: "read" }); bellCount(0); }
}
$("bell").addEventListener("click", () => openInbox().catch((e) => toast(e.message, true)));

$("title").addEventListener("click", () => show(currentSub || current)); // касание заголовка обновляет экран
if (!tg || !tg.initData) {
  $("view").replaceChildren(card("Откройте из Telegram", h("div", { class: "dim" }, "Панель работает только как Mini App внутри бота: напишите боту /app или нажмите кнопку «Панель» рядом с полем ввода.")));
  $("tabs").hidden = true;
} else {
  get("/api/me").then((me) => {
    if (me && me.role === "guest") {
      IS_GUEST = true; TABS = [["home", "home", "Главная", viewGuestHome]];
      $("host").textContent = me.name || "гость"; $("tabs").hidden = true; // у гостя один экран — «Главная»
    }
    else if (me && me.tiles) {
      TILES = me.tiles; OFF = me.hidden || []; LANG = me.lang || "ru"; document.documentElement.lang = LANG;
      $("bell").hidden = $("find").hidden = $("add").hidden = false; get("/api/inbox").then((st) => bellCount(st.unread)).catch(() => {});
    }
    show(location.hash.slice(1));
  }).catch((e) => { $("tabs").hidden = true; $("view").replaceChildren(failure(e)); });
}
