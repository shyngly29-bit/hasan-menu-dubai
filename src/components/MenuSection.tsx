import { useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORIES, DISHES } from '../data/menu'
import { storage } from '../lib/utils'
import CategoryNavigation from './CategoryNavigation'
import DishOrbitCarousel from './DishOrbitCarousel'
import MenuGrid from './MenuGrid'
import { bi } from '../lib/i18n'

type View = 'grid' | 'carousel'

export default function MenuSection() {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const [view, setView] = useState<View>(() => storage.get<View>('hasan-view', 'grid'))
  const lockSpy = useRef(0)

  const groups = useMemo(
    () => CATEGORIES.map((c) => ({ cat: c, dishes: DISHES.filter((d) => d.category === c.id) })).filter((g) => g.dishes.length),
    [],
  )

  useEffect(() => storage.set('hasan-view', view), [view])

  // Подсветка категории при прокрутке
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockSpy.current) return
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id.replace('cat-', ''))
      },
      { rootMargin: '-80px 0px -60% 0px' },
    )
    groups.forEach((g) => {
      const el = document.getElementById(`cat-${g.cat.id}`)
      if (el) io.observe(el)
    })
    // Выше первой категории — подсвечиваем первую
    const first = document.getElementById(`cat-${groups[0].cat.id}`)
    const onScroll = () => {
      if (first && first.getBoundingClientRect().top > 120 && Date.now() >= lockSpy.current) setActive(groups[0].cat.id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [groups, view])

  const select = (id: string) => {
    setActive(id)
    lockSpy.current = Date.now() + 900
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div id="menu" className="scroll-mt-0">
      <CategoryNavigation active={active} onSelect={select} view={view} onView={setView} />
      <div className="mx-auto max-w-6xl px-4 pt-5">
        {groups.map(({ cat, dishes }) => (
          <section key={cat.id} id={`cat-${cat.id}`} aria-labelledby={`h-${cat.id}`} className="mb-8 scroll-mt-[72px]">
            <div className="mb-3 flex items-baseline justify-between gap-3 px-1">
              <h2 id={`h-${cat.id}`} className="text-[26px] font-black tracking-tight text-ink">
                {bi(cat.name)}
              </h2>
              <span className="text-sm font-bold text-muted tabular-nums">{dishes.length}</span>
            </div>
            {view === 'grid' ? <MenuGrid dishes={dishes} /> : <DishOrbitCarousel dishes={dishes} variant="inline" />}
          </section>
        ))}
      </div>
    </div>
  )
}
