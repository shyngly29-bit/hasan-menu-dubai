/**
 * Данные меню Hasan Family Cafe.
 * Источник: постеры «МЕНЮ 1–3» (Google Drive). Цены в тенге.
 * Чтобы изменить цену, название или фото — правьте только этот файл.
 * Фото лежат в public/img/ (WebP).
 */

export type Lang = 'ru' | 'kz' | 'en'
export type L10n = Record<Lang, string>

export interface Category {
  id: string
  name: L10n
  /** Цвет акцента для орбитальной карусели */
  accent: string
}

export interface Extra {
  id: string
  name: L10n
  price: number
}

export interface Dish {
  id: string
  category: string
  name: L10n
  /** Состав, если указан в исходном меню */
  description?: L10n
  /** Порция / вес / объём, если указаны в исходном меню */
  portion?: L10n
  price: number
  image: string
  /** id дополнительных опций из EXTRAS */
  extras?: string[]
}

export const EXTRAS: Record<string, Extra> = {
  cheese: { id: 'cheese', name: { ru: 'Сыр', kz: 'Ірімшік', en: 'Cheese' }, price: 6 },
}

export const CATEGORIES: Category[] = [
  { id: 'doner', name: { ru: 'Донер', kz: 'Донер', en: 'Doner Wraps' }, accent: '#C4A66A' },
  { id: 'burgers', name: { ru: 'Бургеры', kz: 'Бургерлер', en: 'Burgers' }, accent: '#D9C08A' },
  { id: 'pizza', name: { ru: 'Пицца', kz: 'Пицца', en: 'Pizza' }, accent: '#B0563A' },
  { id: 'sushi', name: { ru: 'Суши роллы', kz: 'Суши роллдар', en: 'Sushi Rolls' }, accent: '#8FA38A' },
  { id: 'chicken', name: { ru: 'Чикен', kz: 'Чикен', en: 'Crispy Chicken' }, accent: '#C98B4A' },
]

const img = (f: string) => `img/${f}.webp`
/** Название на трёх языках: [русский, казахский, английский] */
type N = [string, string, string]
const l = ([ru, kz, en]: N): L10n => ({ ru, kz, en })

const doner = (id: string, name: N, price: number): Dish => ({
  id, category: 'doner', name: l(name), price, image: img(`d-${id}`), extras: ['cheese'],
})
const burger = (id: string, name: N, price: number, photo = `d-${id}`): Dish => ({
  id, category: 'burgers', name: l(name), price, image: img(photo), extras: ['cheese'],
})
const pizza = (id: string, name: N, price: number, desc: N): Dish => ({
  id, category: 'pizza', name: l(name), price, image: img(`d-${id}`), description: l(desc),
})
const roll = (id: string, name: N, price: number): Dish => ({
  id, category: 'sushi', name: l(name), price, image: img(`d-${id}`),
})

const RAW_DISHES: Dish[] = [
  // ДОНЕР
  doner('doner-chicken', ['Донер куриный', 'Тауық донері', 'Chicken doner'], 1250),
  doner('doner-assorti', ['Донер ассорти', 'Ассорти донер', 'Mixed doner'], 1500),
  doner('doner-beef', ['Донер говяжий', 'Сиыр етінен донер', 'Beef doner'], 1600),
  doner('doner-cheese', ['Донер с сыром', 'Ірімшікті донер', 'Cheese doner'], 1450),
  doner('doner-fried', ['Донер жареный', 'Қуырылған донер', 'Fried doner'], 1600),
  doner('doner-baton', ['Батон донер', 'Батон донер', 'Baguette doner'], 1600),
  doner('doner-mega', ['Мега донер', 'Мега донер', 'Mega doner'], 2350),

  // БУРГЕРЫ
  burger('burger-chicken', ['Бургер куриный', 'Тауық бургері', 'Chicken burger'], 1600),
  burger('burger-beef', ['Бургер говяжий', 'Сиыр етінен бургер', 'Beef burger'], 1800, 'burger'),
  burger('burger-chicken-2', ['Чикен бургер', 'Чикен бургер', 'Crispy chicken burger'], 1700),
  burger('burger-cheese', ['Сырный бургер', 'Ірімшікті бургер', 'Cheeseburger'], 3800, 'cheeseburger'),

  // ПИЦЦА
  pizza('pizza-margarita', ['Маргарита', 'Маргарита', 'Margherita'], 2500, [
    'Томатный соус, сыр моцарелла, помидоры',
    'Томат соусы, моцарелла ірімшігі, қызанақ',
    'Tomato sauce, mozzarella, tomatoes']),
  pizza('pizza-pepperoni', ['Пепперони', 'Пепперони', 'Pepperoni'], 2700, [
    'Томатный соус, сыр моцарелла, колбаса',
    'Томат соусы, моцарелла ірімшігі, колбаса',
    'Tomato sauce, mozzarella, sausage']),
  pizza('pizza-bolognese', ['Болоньезе', 'Болоньезе', 'Bolognese'], 3190, [
    'Томатный соус, сыр моцарелла, говяжий фарш, помидоры',
    'Томат соусы, моцарелла ірімшігі, сиыр етінің фаршы, қызанақ',
    'Tomato sauce, mozzarella, minced beef, tomatoes']),
  pizza('pizza-chicken-cheese', ['Курица сырная', 'Ірімшікті тауық', 'Cheesy chicken'], 3290, [
    'Томатный соус, сырный соус, курица, сыр моцарелла, помидоры',
    'Томат соусы, ірімшік соусы, тауық еті, моцарелла ірімшігі, қызанақ',
    'Tomato sauce, cheese sauce, chicken, mozzarella, tomatoes']),
  pizza('pizza-four-seasons', ['Четыре сезона', 'Төрт маусым', 'Four seasons'], 3290, [
    'Томатный соус, сыр моцарелла, колбаса, курица, грибы, помидоры',
    'Томат соусы, моцарелла ірімшігі, колбаса, тауық еті, саңырауқұлақ, қызанақ',
    'Tomato sauce, mozzarella, sausage, chicken, mushrooms, tomatoes']),
  pizza('pizza-mushroom', ['Пицца с грибами', 'Саңырауқұлақты пицца', 'Mushroom pizza'], 3290, [
    'Томатный соус, сыр моцарелла, шампиньоны',
    'Томат соусы, моцарелла ірімшігі, шампиньон саңырауқұлағы',
    'Tomato sauce, mozzarella, champignons']),
  pizza('pizza-veggie', ['Вегетарианская', 'Вегетариандық', 'Vegetarian'], 3350, [
    'Томатный соус, сыр моцарелла, помидоры, шампиньоны, листья салата',
    'Томат соусы, моцарелла ірімшігі, қызанақ, шампиньон саңырауқұлағы, салат жапырағы',
    'Tomato sauce, mozzarella, tomatoes, champignons, lettuce']),

  // СУШИ РОЛЛЫ
  roll('roll-california', ['Калифорния', 'Калифорния', 'California'], 1990),
  roll('roll-california-baked', ['Калифорния запечённая', 'Пісірілген Калифорния', 'Baked California'], 2290),
  roll('roll-tempura', ['Темпура', 'Темпура', 'Tempura'], 2190),
  roll('roll-sake-tempura', ['Саке темпура', 'Саке темпура', 'Sake tempura'], 2190),
  roll('roll-caesar', ['Цезарь', 'Цезарь', 'Caesar'], 2290),
  roll('roll-philadelphia', ['Филадельфия', 'Филадельфия', 'Philadelphia'], 2190),
  roll('roll-philadelphia-fried', ['Филадельфия жареная', 'Қуырылған Филадельфия', 'Fried Philadelphia'], 2390),
  roll('roll-philadelphia-light', ['Филадельфия лайт', 'Филадельфия лайт', 'Philadelphia light'], 2800),
  roll('roll-philadelphia-baked', ['Филадельфия запечённая', 'Пісірілген Филадельфия', 'Baked Philadelphia'], 2390),
  roll('roll-geisha', ['Поцелуй гейши', 'Гейша сүйісі', 'Geisha kiss'], 2500),
  roll('roll-burger', ['Roll Burger', 'Roll Burger', 'Roll Burger'], 3190),

  // ЧИКЕН
  { id: 'chicken-7', category: 'chicken', name: l(['Чикен 7 шт', 'Чикен 7 шт', 'Chicken 7 pcs']),
    portion: l(['7 шт', '7 шт', '7 pcs']), price: 1800, image: img('d-chicken-7') },
  { id: 'chicken-14', category: 'chicken', name: l(['Чикен 14 шт', 'Чикен 14 шт', 'Chicken 14 pcs']),
    portion: l(['14 шт', '14 шт', '14 pcs']), price: 3200, image: img('d-chicken-14') },
]

/** Блюда для орбитальной карусели на главном экране */
/**
 * Dubai edition: original KZT prices scaled per category to premium AED levels
 * (anchor = cheapest dish of the category: doner 36, burger 45, pizza 59, roll 48, chicken 69).
 */
const AED_ANCHOR: Record<string, number> = { doner: 36, burgers: 45, pizza: 59, sushi: 48, chicken: 69 }
const minKzt = (cat: string) => Math.min(...RAW_DISHES.filter((d) => d.category === cat).map((d) => d.price))
export const DISHES: Dish[] = RAW_DISHES.map((d) => ({
  ...d,
  price: Math.round((AED_ANCHOR[d.category] ?? 40) * Math.min(1.8, d.price / minKzt(d.category))),
}))

export const SHOWCASE_IDS = [
  'burger-beef', 'doner-chicken', 'pizza-pepperoni', 'roll-philadelphia', 'chicken-7', 'burger-cheese',
]

export const dishById = (id: string) => DISHES.find((d) => d.id === id)
export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)!
