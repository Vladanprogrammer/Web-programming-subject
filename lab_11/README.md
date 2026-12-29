# Лабораторна №11 — REST API датчиків

[Статистика на Render](https://vladan-web-lab11-yi6v.onrender.com/api/sensors/stats) · [Список сенсорів](https://vladan-web-lab11-yi6v.onrender.com/api/sensors)

Проєкт продовжує сервер з лабораторної №10. Він містить Express app, окремий запуск сервера, Router для `/api/sensors`, CRUD, фільтри `status` та `district`, маршрут статистики `/api/sensors/stats`, перевірку вхідних даних і п’ять початкових датчиків.

## Запуск

```sh
npm install
npm run dev
```

Локальний сервер працює на `http://localhost:3000` (або на порту з `PORT`). Перевірте GET `/api/sensors`, GET `/api/sensors/stats`, POST, PUT і DELETE у Postman або Thunder Client. Зміни зберігаються у пам’яті до перезапуску.

Каталог сервера в репозиторії — `lab_11`. Для роботи з постійним сховищем дивіться [лабораторну №12](../lab_12/).
