# Лабораторна робота №7 · Fetch API

[Сторінка на GitHub Pages](https://vladanprogrammer.github.io/Web-programming-subject/lab_7/) · [Дані для перегляду](api/v1/sensors.json)

Сторінка завантажує шість прикладів із методички за допомогою HTTP GET і створює картки сенсорів. За замовчуванням джерелом є статичний JSON у цій папці. У браузері відкрийте DevTools → Network і перезавантажте сторінку, щоб побачити запит sensors.json.

## Підключення MockAPI

Для роботи зі своїм ресурсом створіть у MockAPI ресурс sensors із префіксом /api/v1. Додайте поля name, district, noiseLevel і status та імпортуйте навчальні записи. У [js/sensors.js](js/sensors.js) вкажіть публічну адресу ресурсу в MOCKAPI_URL. Після оновлення сторінки назва джерела зміниться на MockAPI.

Для локальної перевірки запустіть у каталозі lab_7 команду `python3 -m http.server 8080 --bind 127.0.0.1` та відкрийте [локальну сторінку](http://127.0.0.1:8080/).
