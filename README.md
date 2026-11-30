# Heroic

Сайт відеопродакшену Heroic. У репозиторії є вихідний код і зібраний сайт, який відкривається без сервера.

## Розробка

```bash
npm install
npm run dev
```

Сайт відкриється на http://localhost:5173.

Правити сторінки і логіку в `src/`. Стилі — `src/styles.css`. Картинки, іконки і шрифти — `public/`.

## Збірка

```bash
npm run build
```

Команда оновлює файли, з яких сайт відкривається напряму:

- `index.html`
- `assets/app.js`
- `assets/style.css`

Після збірки достатньо відкрити `index.html`.

`node_modules` і `dist` у git не зберігаються.
