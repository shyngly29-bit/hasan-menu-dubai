import { useEffect, useRef, useState } from 'react'
import { Check, ShoppingBag, X } from 'lucide-react'
import { EXTRAS, categoryById } from '../data/menu'
import { useStore } from '../lib/store'
import { flyToCart } from '../lib/flyToCart'
import { asset, cn, formatPrice } from '../lib/utils'
import Sheet from './ui/Sheet'
import { Button } from './ui/button'
import QtyStepper from './QtyStepper'
import { bi } from '../lib/i18n'

export default function ProductBottomSheet() {
  const { openDish, setOpenDish, t, add } = useStore()
  const [dish, setDish] = useState(openDish)
  const [qty, setQty] = useState(1)
  const [extras, setExtras] = useState<string[]>([])
  const imgRef = useRef<HTMLImageElement>(null)

  // Держим последнее блюдо, пока панель закрывается с анимацией
  useEffect(() => {
    if (openDish) {
      setDish(openDish)
      setQty(1)
      setExtras([])
    }
  }, [openDish])

  if (!dish) return null
  const cat = categoryById(dish.category)
  const unit = dish.price + extras.reduce((s, e) => s + EXTRAS[e].price, 0)
  const close = () => setOpenDish(null)

  const submit = () => {
    add(dish.id, qty, extras)
    flyToCart(imgRef.current, asset(dish.image))
    close()
  }

  return (
    <Sheet open={!!openDish} onClose={close} label={bi(dish.name)}>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="relative aspect-[16/11] max-h-[42dvh] w-full overflow-hidden bg-night sm:aspect-[16/10]">
          <img ref={imgRef} src={asset(dish.image)} alt={bi(dish.name)} className="size-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent" />
          <button
            onClick={close}
            aria-label={t('close')}
            className="absolute right-3 top-3 z-30 grid size-11 place-items-center rounded-full bg-night/60 text-white backdrop-blur transition active:scale-90"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="-mt-6 relative px-5 pb-4">
          <span className="text-[11px] font-bold tracking-[0.14em] text-brand uppercase">{bi(cat.name)}</span>
          <h2 className="mt-1 text-[28px] leading-tight font-black tracking-tight">{bi(dish.name)}</h2>
          <p className="mt-1 text-2xl font-black text-brand tabular-nums">{formatPrice(dish.price)}</p>

          {dish.description && (
            <div className="mt-4">
              <h3 className="text-xs font-bold tracking-wider text-muted uppercase">{t('composition')}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-ink/85">{bi(dish.description)}</p>
            </div>
          )}
          {dish.portion && (
            <p className="mt-3 text-sm">
              <span className="font-bold text-muted">{t('portion')}: </span>
              <span className="font-bold">{bi(dish.portion)}</span>
            </p>
          )}

          {dish.extras?.length ? (
            <div className="mt-5">
              <h3 className="mb-2 text-xs font-bold tracking-wider text-muted uppercase">{t('extras')}</h3>
              <div className="flex flex-col gap-2">
                {dish.extras.map((id) => {
                  const ex = EXTRAS[id]
                  const on = extras.includes(id)
                  return (
                    <button
                      key={id}
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => setExtras((p) => (on ? p.filter((x) => x !== id) : [...p, id]))}
                      className={cn(
                        'flex h-14 items-center gap-3 rounded-2xl bg-card px-4 text-left ring-2 transition',
                        on ? 'ring-brand' : 'ring-transparent',
                      )}
                    >
                      <span className={cn('grid size-6 place-items-center rounded-md border-2', on ? 'border-brand bg-brand text-night' : 'border-white/20')}>
                        {on && <Check className="size-4" strokeWidth={3} />}
                      </span>
                      <span className="flex-1 font-bold">{bi(ex.name)}</span>
                      <span className="font-extrabold text-muted tabular-nums">+{formatPrice(ex.price)}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-white/5 bg-cream px-5 pt-3">
        <QtyStepper value={qty} onChange={setQty} min={1} size="md" />
        <Button size="lg" onClick={submit} className="min-w-0 flex-1 justify-between gap-2 px-4 text-[15px] min-[400px]:px-5">
          <span className="flex items-center gap-1.5">
            <ShoppingBag className="size-5 min-[370px]:hidden" aria-hidden />
            <span className="sr-only min-[370px]:not-sr-only">{t('toCart')}</span>
          </span>
          <span className="tabular-nums">{formatPrice(unit * qty)}</span>
        </Button>
      </div>
    </Sheet>
  )
}
