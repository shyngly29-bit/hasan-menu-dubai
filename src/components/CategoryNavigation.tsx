import { useEffect, useRef } from 'react'
import { GalleryHorizontal, LayoutList, Search } from 'lucide-react'
import { CATEGORIES } from '../data/menu'
import { useStore } from '../lib/store'
import { cn } from '../lib/utils'
import { bi } from '../lib/i18n'

interface Props {
  active: string
  onSelect: (id: string) => void
  view: 'grid' | 'carousel'
  onView: (v: 'grid' | 'carousel') => void
}

export default function CategoryNavigation({ active, onSelect, view, onView }: Props) {
  const { t, setSearchOpen } = useStore()
  const scroller = useRef<HTMLDivElement>(null)

  // Держим активную категорию в зоне видимости панели
  useEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>(`[data-cat="${active}"]`)
    const box = scroller.current
    if (!el || !box) return
    box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <nav aria-label={t('menu')} className="sticky top-0 z-30 border-b border-white/5 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-2 py-2.5 pl-4 pr-2">
        <div ref={scroller} className="no-scrollbar relative flex flex-1 gap-2 overflow-x-auto scroll-smooth">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              data-cat={c.id}
              onClick={() => onSelect(c.id)}
              aria-current={active === c.id ? 'true' : undefined}
              className={cn(
                'h-10 shrink-0 rounded-full px-4 text-sm font-bold whitespace-nowrap transition-colors',
                active === c.id ? 'bg-raised text-white' : 'bg-card text-ink ring-1 ring-white/[0.07] hover:bg-raised',
              )}
            >
              {bi(c.name)}
            </button>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-1 border-l border-white/10 pl-2">
          <button
            onClick={() => onView(view === 'grid' ? 'carousel' : 'grid')}
            aria-label={view === 'grid' ? t('carousel') : t('grid')}
            title={view === 'grid' ? t('carousel') : t('grid')}
            className="grid size-10 place-items-center rounded-full bg-card ring-1 ring-white/[0.07] transition active:scale-90"
          >
            {view === 'grid' ? <GalleryHorizontal className="size-[18px]" /> : <LayoutList className="size-[18px]" />}
          </button>
          <button
            onClick={() => setSearchOpen(true)}
            aria-label={t('search')}
            className="grid size-10 place-items-center rounded-full bg-card ring-1 ring-white/[0.07] transition active:scale-90"
          >
            <Search className="size-[18px]" />
          </button>
        </div>
      </div>
    </nav>
  )
}
