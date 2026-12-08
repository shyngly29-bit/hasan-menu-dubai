import type { Lang } from '../data/menu'

const dict = {
  menu: { ru: 'Меню', kz: 'Мәзір', en: 'Menu' },
  search: { ru: 'Поиск', kz: 'Іздеу', en: 'Search' },
  searchPh: { ru: 'Найти блюдо…', kz: 'Тағамды іздеу…', en: 'Find a dish…' },
  nothing: { ru: 'Ничего не найдено', kz: 'Ештеңе табылмады', en: 'Nothing found' },
  toCart: { ru: 'В корзину', kz: 'Себетке', en: 'Add to cart' },
  add: { ru: 'Добавить', kz: 'Қосу', en: 'Add' },
  openMenu: { ru: 'Всё меню', kz: 'Бүкіл мәзір', en: 'Full menu' },
  cart: { ru: 'Корзина', kz: 'Себет', en: 'Cart' },
  emptyCart: { ru: 'Корзина пуста', kz: 'Себет бос', en: 'Cart is empty' },
  emptyHint: { ru: 'Добавьте блюда из меню', kz: 'Мәзірден тағам қосыңыз', en: 'Add dishes from the menu' },
  total: { ru: 'Итого', kz: 'Барлығы', en: 'Total' },
  clear: { ru: 'Очистить', kz: 'Тазалау', en: 'Clear' },
  table: { ru: 'Столик', kz: 'Үстел', en: 'Table' },
  showCashier: { ru: 'Показать кассиру', kz: 'Кассирге көрсету', en: 'Show to cashier' },
  sendWa: { ru: 'Отправить в WhatsApp', kz: 'WhatsApp-қа жіберу', en: 'Send via WhatsApp' },
  yourOrder: { ru: 'Ваш заказ', kz: 'Сіздің тапсырысыңыз', en: 'Your order' },
  showHint: {
    ru: 'Покажите этот экран кассиру или официанту',
    kz: 'Осы экранды кассирге немесе даяшыға көрсетіңіз',
    en: 'Show this screen to the cashier or waiter',
  },
  back: { ru: 'Назад', kz: 'Артқа', en: 'Back' },
  extras: { ru: 'Дополнительно', kz: 'Қосымша', en: 'Extras' },
  composition: { ru: 'Состав', kz: 'Құрамы', en: 'Ingredients' },
  portion: { ru: 'Порция', kz: 'Порция', en: 'Portion' },
  grid: { ru: 'Список', kz: 'Тізім', en: 'List' },
  carousel: { ru: 'Карусель', kz: 'Карусель', en: 'Carousel' },
  close: { ru: 'Закрыть', kz: 'Жабу', en: 'Close' },
  prev: { ru: 'Предыдущее', kz: 'Алдыңғы', en: 'Previous' },
  next: { ru: 'Следующее', kz: 'Келесі', en: 'Next' },
  pcs: { ru: 'шт', kz: 'шт', en: 'pcs' },
  remove: { ru: 'Удалить', kz: 'Жою', en: 'Remove' },
  waNote: {
    ru: 'Заказ откроется в WhatsApp — нажмите «Отправить» там.',
    kz: 'Тапсырыс WhatsApp-та ашылады — сол жерде «Жіберу» басыңыз.',
    en: 'The order opens in WhatsApp — tap “Send” there.',
  },
  hello: { ru: 'Здравствуйте!', kz: 'Сәлеметсіз бе!', en: 'Hello!' },
  with: { ru: 'с', kz: 'мен', en: 'with' },
} satisfies Record<string, Record<Lang, string>>

export type TKey = keyof typeof dict
/** Двуязычная строка «казахский / русский»; если совпадают — одна */
/** English-only Dubai edition */
export const bi = (x?: { kz: string; ru: string; en?: string }) => (!x ? '' : (x.en ?? x.kz))
export const translate = (key: TKey) => bi(dict[key])
