# Growing Landing

Учебный проект: одностраничный лендинг-портфолио на **HTML, CSS и Vanilla JavaScript**.
Сайт развивается от лекции к лекции; без фреймворков, библиотек и сервера.

## Запуск

Откройте `index.html` в браузере (или любым статическим сервером, например
`python -m http.server 5500`).

## Лабораторная работа №14 — JSON, Storage, таймеры и асинхронность

| № | Что сделано | Где |
|---|-------------|-----|
| 01 | `JSON.stringify` / `JSON.parse` для массива `projects`, сравнение типов и длины (см. консоль) | `js/script.js` |
| 02 | Тест всех методов `localStorage`, включая `clear()`, на отдельной странице | `storage-test.html`, `js/storage-test.js` |
| 03 | Тема сохраняется в `localStorage`; переключатель и `aria-pressed` работают и восстанавливаются на обеих страницах | `js/theme.js`, `index.html`, `about.html` |
| 04 | Фильтры (`category`, `technology`, `sortBy`) хранятся одним JSON-объектом `filters` и восстанавливаются вместе с активной кнопкой и `select` | `js/script.js` |
| 05 | Черновик всех полей формы (`draft`): сохраняется при вводе/изменении, восстанавливается после перезагрузки и удаляется только после успешной отправки | `js/script.js` |
| 06 | Счётчик загрузок страницы в текущей вкладке (`sessionStorage`) в футере | `js/script.js`, `index.html` |
| 07 | Избранное: в `localStorage` лежат только ID проектов; сердечко в `createProjectCard` | `js/script.js`, `css/styles.css` |
| 08 | Кнопка-фильтр «Избранное» со счётчиком; работает вместе с поиском, категорией, технологией и сортировкой; Empty State; сброс `limit` до 4 | `js/script.js`, `index.html` |
| 09–10 | Автоматическая смена отзывов каждые 5 секунд, `startSlider()` / `stopSlider()`, пауза при наведении (и при фокусе с клавиатуры), без дублирования интервалов | `js/script.js` |
| 11 | `debounce` (300 мс) для поиска; `query` обновляется сразу, откладывается только рендер; очистка — сразу | `js/script.js` |
| 12 | `sendForm(success)` на `Promise`, проверка `then / catch / finally` | `js/script.js` |
| 13 | Асинхронный `submit` (`async/await`, `try/catch/finally`), 6 проверок из №13, флаг `sending`, при успехе — очистка формы и черновика, при ошибке — данные сохраняются | `js/script.js` |
| 14 | Блок статуса `#form-status` (Loading / Success / Error), `setState()`, спиннер, блокировка кнопки и полей на время отправки | `index.html`, `css/styles.css`, `js/script.js` |
| 15 | README и репозиторий | `README.md` |

### Как проверить оба сценария отправки

В `js/script.js` есть константа `FORCE_RESULT`:

- `true` — отправка всегда успешна;
- `false` — всегда ошибка;
- `null` — случайно (≈ 70 % успеха).

### Тест `clear()`

`storage-test.html` нужно открывать на **отдельном origin** (например, другой порт),
потому что `localStorage.clear()` удаляет все ключи origin, в том числе настройки сайта.

### Ключи Web Storage

| Ключ | Хранилище | Содержимое |
|------|-----------|-----------|
| `theme` | localStorage | `"dark"` / `"light"` |
| `filters` | localStorage | `{ category, technology, sortBy }` |
| `favorites` | localStorage | массив ID проектов |
| `draft` | localStorage | JSON-объект полей формы: `name`, `email`, `phone`, `service`, `message`, `agree` |
| `visits` | sessionStorage | число загрузок в текущей вкладке |

## История лабораторных

Лабораторные №6–13 — объекты, массивы, функции, события, DOM, фильтры, поиск и валидация форм.
