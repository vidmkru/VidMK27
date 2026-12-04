# VidMK26 — сайт форума

Статический сайт на Vite + React + Tailwind. Своего бэкенда нет: весь контент
лежит в репозитории и попадает в сборку.

## Запуск

```
npm install
npm run dev
```

## Где что лежит

- `src/data/*.json` — контент: спикеры, логотипы партнёров, FAQ, школы, клубы,
  города, видео-приглашения и отзывы. Порядок задаёт поле `order`.
- `public/media/` — картинки сайта (WebP). Остальные картинки — на `files.vidmk.ru`.
- `src/pages/` — страницы, `src/components/` — блоки страниц.
- `.env` — `VITE_YANDEX_MAPS_KEY`, ключ Яндекс.Карт для `/regions`
  (файл не в git; для деплоя ключ прописан в `.github/workflows/deploy.yml`).

## Аналитика

Яндекс.Метрика (108802134, 53279038) и Top.Mail.ru (3765428) подключены в
`index.html`. Переходы между страницами для Top.Mail.ru отправляет
`src/lib/RouteAnalytics.jsx`.

## Деплой

Пуш в `main` → GitHub Actions собирает `dist/` и выкладывает по SFTP
(`.github/workflows/deploy.yml`).
