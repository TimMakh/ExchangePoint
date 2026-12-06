# ExchangePoint

Веб-приложение пункт обмена валют: актуальные курсы по данным ЦБ РФ, таблица покупки/продажи и калькулятор обмена (рубли и иностранные валюты).

## Что умеет сайт

- загружает официальные курсы ЦБ через открытый JSON-API;
- показывает курсы «мы покупаем» и «мы продаём» с фиксированной разницей в рублях;
- считает сумму обмена: что отдаёте / что получаете (в том числе обмен валюты на валюту через рубль);
- обновление курсов по кнопке без перезагрузки страницы.

## Технологии

- HTML5, CSS3
- JavaScript (ES-модули: `import` / `export`)
- Нативный DOM: `querySelector`, `createElement`, `addEventListener`, `classList`
- `fetch` для запроса курсов
- Без jQuery, React, Vue и других библиотек для DOM

## Запуск локально

Нужен локальный HTTP-сервер (ES-модули не открываются надёжно через `file://`).

**Вариант 1 — npx:**

```bash
cd путь/к/проекту
npx serve .
```

Открой в браузере адрес из терминала (обычно `http://localhost:3000`).

**Вариант 2 — Live Server** в редакторе кода (расширение) → «Go Live».

## Структура проекта

```
dom/
├── index.html          страница сайта
├── css/
│   └── style.css       стили
├── js/
│   ├── config.js       URL ЦБ, список валют, маржа
│   ├── api.js          загрузка и разбор JSON ЦБ
│   ├── rates.js        расчёт курсов и сумм обмена
│   ├── ui.js           таблица, форма, обработчики
│   └── main.js         запуск приложения
└── README.md
```

## Публикация (GitHub Pages)

1. Репозиторий на GitHub, ветка `main`.
2. **Settings → Pages → Build and deployment:** Source — **Deploy from a branch**, Branch — **main**, папка **/ (root)**.
3. Через 1–2 минуты сайт будет по адресу  
   `https://<username>.github.io/<repo>/`

**Демо:** https://timmakh.github.io/ExchangePoint/

После первого push включи Pages: репозиторий → **Settings → Pages** → branch **main** → **Save** (если сайт ещё не открывается).

## Автор

**Tim Makh**  
GitHub: [github.com/TimMakh](https://github.com/TimMakh)