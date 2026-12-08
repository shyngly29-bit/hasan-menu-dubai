import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { categoryById, type Dish } from '../data/menu'
import { useStore } from '../lib/store'
import { flyToCart } from '../lib/flyToCart'
import { asset, cn, formatPrice, prefersReducedMotion } from '../lib/utils'
import { Button } from './ui/button'
import { bi } from '../lib/i18n'

interface Props {
  dishes: Dish[]
  variant?: 'hero' | 'inline'
  footer?: ReactNode
}

/**
 * Орбитальная карусель блюд.
 * Блюдо движется по дуге (центр орбиты под сценой): текущее уходит за край,
 * следующее выходит с противоположной стороны. Название меняется побуквенно,
 * акцентный цвет плавно перетекает под категорию блюда.
 * Переключение — горизонтальный свайп или кнопки; вертикальная прокрутка страницы не перехватывается.
 */
export default function DishOrbitCarousel({ dishes, variant = 'hero', footer }: Props) {
  const { t, add, setOpenDish } = useStore()
  const [index, setIndex] = useState(0)
  const rootRef = useRef<HTMLElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const titleRef = useRef<HTMLHeadingElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)
  const prevIndex = useRef(0)
  const dirRef = useRef(1)
  const busy = useRef(false)
  const pointer = useRef<{ x: number; y: number } | null>(null)

  const hero = variant === 'hero'
  const dish = dishes[index] ?? dishes[0]
  const cat = categoryById(dish.category)
  const n = dishes.length

  // Сброс при смене набора блюд (например, другая категория)
  useEffect(() => {
    setIndex(0)
    prevIndex.current = 0
  }, [dishes])

  // Начальная расстановка слайдов
  useLayoutEffect(() => {
    slideRefs.current.forEach((el, i) => {
      if (el) gsap.set(el, { rotation: i === index ? 0 : 75, autoAlpha: i === index ? 1 : 0 })
    })
    if (rootRef.current) gsap.set(rootRef.current, { '--accent': cat.accent })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dishes])

  // Анимация перехода
  useLayoutEffect(() => {
    const from = prevIndex.current
    if (from === index) return
    prevIndex.current = index
    const dir = dirRef.current
    const out = slideRefs.current[from]
    const inn = slideRefs.current[index]
    const reduce = prefersReducedMotion()
    busy.current = true
    const done = () => { busy.current = false }

    if (rootRef.current) gsap.to(rootRef.current, { '--accent': cat.accent, duration: reduce ? 0 : 0.7, ease: 'power2.out' })

    if (reduce) {
      if (out) gsap.set(out, { autoAlpha: 0 })
      if (inn) gsap.fromTo(inn, { rotation: 0, autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, onComplete: done })
      return
    }
    const tl = gsap.timeline({ onComplete: done, defaults: { ease: 'power3.inOut' } })
    if (out) {
      tl.to(out, { rotation: -75 * dir, autoAlpha: 0, duration: 0.75 }, 0)
        .to(out.querySelector('img'), { rotation: -90 * dir, duration: 0.75 }, 0)
    }
    if (inn) {
      tl.fromTo(inn, { rotation: 75 * dir, autoAlpha: 0 }, { rotation: 0, autoAlpha: 1, duration: 0.8 }, 0.08)
        .fromTo(inn.querySelector('img'), { rotation: 90 * dir }, { rotation: 0, duration: 0.8 }, 0.08)
    }
    const chars = titleRef.current?.querySelectorAll('[data-ch]')
    if (chars?.length) {
      tl.fromTo(chars, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.018, ease: 'power3.out' }, 0.25)
    }
    if (metaRef.current) {
      tl.fromTo(metaRef.current.children, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' }, 0.3)
    }
    return () => { tl.progress(1) }
  }, [index, cat.accent])

  const go = useCallback(
    (step: number) => {
      if (n < 2 || busy.current) return
      dirRef.current = step > 0 ? 1 : -1
      setIndex((i) => (i + step + n) % n)
    },
    [n],
  )
  const goTo = (i: number) => {
    if (i === index || busy.current) return
    dirRef.current = i > index ? 1 : -1
    setIndex(i)
  }

  // Свайп только по горизонтали: touch-action: pan-y оставляет вертикальный скролл браузеру
  const onPointerDown = (e: React.PointerEvent) => { pointer.current = { x: e.clientX, y: e.clientY } }
  const onPointerUp = (e: React.PointerEvent) => {
    const p = pointer.current
    pointer.current = null
    if (!p) return
    const dx = e.clientX - p.x
    const dy = e.clientY - p.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    add(dish.id)
    const img = slideRefs.current[index]?.querySelector('img') ?? e.currentTarget
    flyToCart(img as HTMLElement, asset(dish.image))
  }

  const stageH = hero ? 'h-[250px] min-[400px]:h-[280px] md:h-[340px]' : 'h-[220px] md:h-[280px]'
  const plate = hero ? 'size-[210px] min-[400px]:size-[236px] md:size-[290px]' : 'size-[180px] md:size-[230px]'

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label={hero ? 'Hasan Family Cafe' : bi(cat.name)}
      onKeyDown={onKey}
      className={cn('hero-bg relative isolate overflow-hidden text-white', hero ? '' : 'rounded-[28px] shadow-lift')}
    >
      {/* Сцена с орбитой */}
      <div
        className={cn('relative mx-auto max-w-xl touch-pan-y select-none', stageH)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (pointer.current = null)}
      >
        {/* Траектория: окружность с центром под сценой, проходит через центр блюда */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[230%] -translate-x-1/2 rounded-full border border-dashed border-white/15"
        />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[230%] -translate-x-1/2 scale-[0.82] rounded-full border border-white/5" />

        {dishes.map((d, i) => (
          <div
            key={d.id}
            ref={(el) => { slideRefs.current[i] = el }}
            aria-hidden={i !== index}
            className="absolute inset-0 flex items-center justify-center will-change-transform"
            style={{ transformOrigin: '50% 165%', visibility: i === index ? 'visible' : 'hidden' }}
          >
            <button
              type="button"
              tabIndex={i === index ? 0 : -1}
              onClick={() => setOpenDish(d)}
              aria-label={bi(d.name)}
              className={cn('relative rounded-full p-1.5', plate)}
              style={{ background: 'conic-gradient(from 210deg, var(--color-gold), var(--accent), #fff3, var(--color-gold))' }}
            >
              <img
                src={asset(d.image)}
                alt=""
                width={300}
                height={300}
                loading={i === 0 && hero ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                className="size-full rounded-full object-cover shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]"
              />
            </button>
          </div>
        ))}

        {n > 1 && (
          <>
            <Button variant="glass" size="icon" aria-label={t('prev')} onClick={() => go(-1)} className="absolute left-3 top-1/2 z-10 -translate-y-1/2 backdrop-blur-sm active:scale-90">
              <ChevronLeft className="size-5" />
            </Button>
            <Button variant="glass" size="icon" aria-label={t('next')} onClick={() => go(1)} className="absolute right-3 top-1/2 z-10 -translate-y-1/2 backdrop-blur-sm active:scale-90">
              <ChevronRight className="size-5" />
            </Button>
          </>
        )}
      </div>

      {/* Информация о блюде */}
      <div className="relative mx-auto max-w-xl px-5 pb-5 text-center" aria-live="polite">
        <div ref={metaRef} className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
            {bi(cat.name)}
            {dish.portion && <span className="text-white/70">· {bi(dish.portion)}</span>}
          </span>
        </div>
        <h2
          ref={titleRef}
          key={dish.id}
          className="mt-2.5 overflow-hidden text-[22px] leading-[1.15] font-black tracking-tight text-balance min-[400px]:text-[26px] md:text-4xl"
        >
          {bi(dish.name).split(' ').map((w, wi, arr) => (
            <span key={wi} className="inline-block overflow-hidden whitespace-nowrap pb-0.5 align-bottom">
              {[...w].map((c, ci) => (
                <span key={ci} data-ch className="inline-block">{c}</span>
              ))}
              {wi < arr.length - 1 && ' '}
            </span>
          ))}
        </h2>
        {dish.description && (
          <p className="mx-auto mt-1.5 line-clamp-3 max-w-sm text-[13px] leading-snug text-white/65">{bi(dish.description)}</p>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <span className="text-2xl font-black text-gold tabular-nums">{formatPrice(dish.price)}</span>
          <Button size="md" onClick={handleAdd} className="pl-4">
            <Plus className="size-5" strokeWidth={3} /> {t('toCart')}
          </Button>
        </div>

        {n > 1 && (
          <div className="mt-4 flex justify-center gap-1.5" role="tablist">
            {dishes.map((d, i) => (
              <button
                key={d.id}
                role="tab"
                aria-selected={i === index}
                aria-label={bi(d.name)}
                onClick={() => goTo(i)}
                className="grid h-6 place-items-center px-0.5"
              >
                <span className={cn('block h-1.5 rounded-full transition-all duration-300', i === index ? 'w-6 bg-gold' : 'w-1.5 bg-white/30')} />
              </button>
            ))}
          </div>
        )}
        {footer}
      </div>
    </section>
  )
}
