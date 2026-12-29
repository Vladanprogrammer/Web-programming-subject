# Акустична варта — лабораторні роботи №3 і №5

[Відкрити сторінку №5](https://vladanprogrammer.github.io/Web-programming-subject/lab_5/)

Адаптивна верстка односторінкового сайту за допомогою **Flexbox**, **CSS Grid** та препроцесора **SCSS**
(Mobile First, breakpoints 768px і 1024px).

## Структура

```
acoustic-watch/
├── index.html
├── assets/images/   (logo.svg, hero.svg)
├── css/main.css     (результат компіляції SCSS)
└── scss/
    ├── _variables.scss
    ├── _mixins.scss
    ├── _base.scss
    ├── _layout.scss
    ├── _components.scss
    └── main.scss    (точка входу, @use)
```

## Компіляція SCSS

```bash
npm install            # встановлює sass
npm run build          # одноразова компіляція scss/main.scss -> css/main.css
npm run sass           # режим watch
```

Після компіляції відкрийте `index.html` у браузері та перевірте сторінку в DevTools
(Device Toolbar: 375px, 768px, 1024px, 1200px+).

## Публікація на GitHub

```bash
git init
git add .
git commit -m "Lab 3: responsive layout with SCSS"
git branch -M main
git remote add origin https://github.com/<ваш-логін>/acoustic-watch.git
git push -u origin main
```

## Лабораторна №5: класи JavaScript

```
js/
├── models/
│   ├── NoiseSensor.js        (NoiseSensor, MobileNoiseSensor, NOISE_LIMITS)
│   └── NoiseMeasurement.js
├── services/
│   └── MonitoringSystem.js
├── app.js                    (інтеграція зі сторінкою)
└── experiments.js            (консольні експерименти: node js/experiments.js)
```

Сторінку потрібно відкривати через сервер (VS Code Live Server або GitHub Pages), бо `type="module"` не працює з `file://`.
