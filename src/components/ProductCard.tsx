import { useRef } from 'react'
import { Plus } from 'lucide-react'
import type { Dish } from '../data/menu'
import { useStore } from '../lib/store'
import { flyToCart } from '../lib/flyToCart'
import { asset, formatPrice } from '../lib/utils'
import QtyStepper from './QtyStepper'
import { bi } from '../lib/i18n'

export default function ProductCard({ dish }: { dish: Dish }) {
  const { t, add, qtyOf, lines, setQty, setOpenDish } = useStore()
  const imgRef = useRef<HTMLImageElement>(null)
  const qty = qtyOf(dish.id)

  const plus = () => {
    add(dish.id)
    flyToCart(imgRef.current, asset(dish.image))
  }
  // «−» уменьшает последнюю добавленную позицию этого блюда
  const change = (v: number) => {
    if (v > qty) return plus()
    const last = [...lines].reverse().find((l) => l.dishId === dish.id)
    if (last) setQty(last.key, last.qty - 1)
  }

  return (
    <article className="group relative flex items-stretch gap-3.5 rounded-[22px] bg-card p-2.5 pr-3 shadow-soft ring-1 ring-white/[0.04] transition-shadow hover:shadow-lift">
      <button
        type="button"
        onClick={() => setOpenDish(dish)}
        className="absolute inset-0 z-0 rounded-[22px]"
        aria-label={bi(dish.name)}
      />
      <div className="relative size-[92px] shrink-0 overflow-hidden rounded-2xl bg-cream min-[400px]:size-[104px]">
        <img
          ref={imgRef}
          src={asset(dish.image)}
          alt=""
          width={104}
          height={104}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {qty > 0 && (
          <span className="absolute left-1.5 top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-brand px-1.5 text-xs font-extrabold text-night shadow">
            {qty}
          </span>
        )}
      </div>
      <div className="pointer-events-none relative z-10 flex min-w-0 flex-1 flex-col py-1">
        <h3 className="text-[19px] leading-[1.1] text-ink min-[400px]:text-[21px]">{bi(dish.name)}</h3>
        {dish.description && (
          <p className="mt-1 line-clamp-4 text-xs leading-snug text-muted">{bi(dish.description)}</p>
        )}
        {dish.portion && <p className="mt-1 text-xs font-semibold text-muted">{bi(dish.portion)}</p>}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-1.5 pt-2">
          <span className="text-lg font-black whitespace-nowrap text-brand tabular-nums">{formatPrice(dish.price)}</span>
          <div className="pointer-events-auto">
            {qty > 0 ? (
              <QtyStepper value={qty} onChange={change} />
            ) : (
              <button
                type="button"
                onClick={plus}
                aria-label={`${t('add')}: ${bi(dish.name)}`}
                className="grid size-11 place-items-center rounded-full bg-brand text-night shadow-[0_8px_18px_-8px_rgb(196_166_106/0.9)] transition active:scale-90 hover:bg-brand-dark"
              >
                <Plus className="size-5" strokeWidth={3} />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
