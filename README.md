# Hasan Family Café — Dubai edition (English, AED)

Отдельная английская премиум-версия QR-меню для показа клиентам в Дубае. Оригинал (Desktop\Сайт\серж\hasan-menu) не тронут.

- Стиль: obsidian + brushed brass, Instrument Serif + Manrope (концепция согласована с GPT).
- Цены: тенге из оригинала пересчитываются в AED по категориям в `src/data/menu.ts` (якоря: донер 36, бургер 45, пицца 59, ролл 48, курица 69).
- WhatsApp-заказ выключен (`src/data/config.ts`), чтобы демо-заказы не уходили в реальное кафе.

`npm install && npm run build` → `dist/`.

