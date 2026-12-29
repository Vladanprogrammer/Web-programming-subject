# Лабораторна №10 — Node.js та Express API

[Сенсори на Render](https://vladan-web-lab10-yi6v.onrender.com/api/sensors) · [Сенсор №1](https://vladan-web-lab10-yi6v.onrender.com/api/sensors/1)

У проєкті є три маршрути: `GET /`, `GET /api/sensors`, `GET /api/sensors/:id`. Дані поки що зберігаються у `src/data/sensors.js`. Порт читається з `process.env.PORT`, за локального запуску використовується 3000.

## Запуск

`npm install`
`npm run dev`

Перевірте у браузері або curl: `/`, `/api/sensors`, `/api/sensors/1` та `/api/sensors/999` (останній має повернути 404). Для production використовуйте `npm start`. Каталог сервера в репозиторії — `lab_10`.
