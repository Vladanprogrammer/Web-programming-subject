# Лабораторна робота №13 · Angular-додаток з серверною частиною

Владислав Шершун, КН-42 · Web-програмування · Викладач Олег Силін

## Запуск

[Angular](http://localhost:4200/sensors) · [REST API](http://localhost:3000/api/sensors/search) · [Статистика](http://localhost:3000/api/sensors/statistics/summary) · [Стан сервера](http://localhost:3000/health)

Angular і Express працювали локально, база даних розміщена в MongoDB Atlas. [Вихідний код на GitHub](https://github.com/Vladanprogrammer/Web-programming-subject/tree/main/lab_13). На Render розгорнуто [Angular](https://vladan-web-lab13-yi6v.onrender.com/sensors) і [спільний API робіт №12–13](https://vladan-web-lab12-yi6v.onrender.com/api/sensors/search). Для публічної демонстрації використано окрему колекцію sensors_render. Наведені нижче скриншоти та журнал зберігають результати локальної перевірки з Atlas. Команди запуску наведено в [README.md](README.md).

## Реалізація

Компонент SensorsComponent відображає форму, пошук, таблицю та вісім показників. SensorApiService передає дані через HttpClient. Значення форми зв’язані з моделлю через ngModel. Express перевіряє поля й передає запити до MongoDB через Mongoose.

У маршруті /search етапи $match і $sort відбирають та впорядковують документи. Через $facet сервер формує поточну сторінку та рахує загальну кількість результатів. Кнопки переходу зберігають застосовані фільтри. Підсумки /statistics/summary обчислюються окремо через $group.

## Перевірки у Chromium

| Крок | Дія | HTTP | Фактичний результат |
|---|---|---|---|
| 1 | Відкрити /sensors | GET 200, GET 200 | 30 сенсорів, 5 із низьким зарядом |
| 2 | Створити Demo-13 | POST 201 | Львів, active, 50 %, 45 дБ, онлайн. У базі 31 документ |
| 3 | Перезавантажити | GET 200 | Збережено той самий _id і заряд 50 % |
| 4 | Змінити заряд на 15 % | PATCH 200 | 6 сенсорів із зарядом нижче 20 % |
| 5 | Фільтр Demo-13 та active | GET 200 | Один рядок, загалом 31 сенсор |
| 6 | Сортувати за зарядом | GET 200 | Чотири сторінки по 10, 10, 10 і 1 запису. Значення спадають від 99 % до 12 % |
| 7 | Знайти NoSensor-13 | GET 200 | Записів не знайдено |
| 8 | Ввести заряд 101 % | Без запиту | Форма блокує збереження |
| 9 | Скасувати, потім підтвердити видалення | Без запиту, потім DELETE 204 | Після скасування документ залишився. Після підтвердження в базі 30 документів |
| 10 | Зупинити і перезапустити Express | Відмова з’єднання, потім двічі GET 200 | Після оновлення відновлено таблицю й початкові показники |

Для незалежної перевірки використовувався драйвер MongoDB і запит за _id 6b3083d27ab54671c9981e5f. Журнал Chromium і результати читання Atlas збережено в [results.json](results.json). Зображення Network і Atlas відтворюють ці дані в локальному переглядачі.

## Висновок

Усі десять перевірок пройдено. Зміна заряду вплинула на статистику всієї колекції, а пошук обмежив тільки таблицю. Усі сім серверних тестів завершилися успішно. Angular зібрано в режимі production.

## Скриншоти

### Головна сторінка

![Головна сторінка](screenshots/home.png)

### Нова форма

![Нова форма](screenshots/create.png)

### Новий запис

![Новий запис](screenshots/created.png)

### Редагування

![Редагування](screenshots/edit.png)

### Статистика

![Статистика](screenshots/dashboard.png)

### Фільтри

![Фільтри](screenshots/filter.png)

### Сортування

![Сортування](screenshots/sort.png)

### Порожній список

![Порожній список](screenshots/empty.png)

### Перевірка заряду

![Перевірка заряду](screenshots/invalid.png)

### MongoDB Atlas

![MongoDB Atlas](screenshots/atlas.png)

### Зупинка сервера

![Зупинка сервера](screenshots/offline.png)

### Відновлення

![Відновлення](screenshots/restored.png)

### Мережеві запити

![Мережеві запити](screenshots/network.png)

## Використані джерела

Методичні вказівки до лабораторної роботи №13 та навчальний проєкт lab_13. [Angular HttpClient](https://angular.dev/guide/http) · [Форми Angular](https://angular.dev/guide/forms/template-driven-forms) · [MongoDB $group](https://www.mongodb.com/docs/manual/reference/operator/aggregation/group/)
