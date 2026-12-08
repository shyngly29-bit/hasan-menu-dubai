# Hasan Family Café — Dubai edition (English, AED)

Отдельная английская премиум-версия QR-меню для показа клиентам в Дубае. Оригинал (Desktop\Сайт\серж\hasan-menu) не тронут.

- Стиль: obsidian + brushed brass, Instrument Serif + Manrope (концепция согласована с GPT).
- Цены: тенге из оригинала пересчитываются в AED по категориям в `src/data/menu.ts` (якоря: донер 36, бургер 45, пицца 59, ролл 48, курица 69).
- WhatsApp-заказ выключен (`src/data/config.ts`), чтобы демо-заказы не уходили в реальное кафе.

`npm install && npm run build` → `dist/`.


## Публикация
Живой сайт: https://shyngly29-bit.github.io/hasan-menu-dubai/ (GitHub Pages из ветки `gh-pages`; Actions-деплой падал с ошибкой артефакта, поэтому убран).
Обновить: `npm run build`, затем залить содержимое `dist/` в ветку `gh-pages` (с файлом `.nojekyll`).
