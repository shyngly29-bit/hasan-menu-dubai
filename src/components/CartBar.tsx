import { ShoppingBag } from 'lucide-react'
import { useStore } from '../lib/store'
import { cn, formatPrice } from '../lib/utils'

/** Закреплённая кнопка корзины внизу экрана */
export default function CartBar() {
  const { t, count, total, setCartOpen } = useStore()
  const empty = count === 0
  return (
    <div className="pb-safe pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pt-3">
      <button
        id="cart-target"
        onClick={() => setCartOpen(true)}
        aria-label={`${t('cart')}: ${count}`}
        className={cn(
          'pointer-events-auto mx-auto flex h-16 w-full max-w-md items-center gap-3 rounded-full pl-2 pr-6 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.55)] transition-colors',
          empty ? 'bg-raised/90 text-white backdrop-blur' : 'bg-brand text-night',
        )}
      >
        <span className="relative grid size-12 place-items-center rounded-full bg-white/15">
          <ShoppingBag className="size-[22px]" />
          {!empty && (
            <span className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1 text-xs font-black text-night tabular-nums">
              {count}
            </span>
          )}
        </span>
        <span className="min-w-0 truncate text-sm font-extrabold min-[380px]:text-[15px]">{empty ? t('emptyCart') : t('cart')}</span>
        {!empty && <span className="ml-auto text-lg font-black whitespace-nowrap tabular-nums">{formatPrice(total)}</span>}
      </button>
    </div>
  )
}
