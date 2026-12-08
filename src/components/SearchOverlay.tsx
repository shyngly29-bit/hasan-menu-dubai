import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Search, X } from 'lucide-react'
import { DISHES, categoryById } from '../data/menu'
import { useStore } from '../lib/store'
import ProductCard from './ProductCard'
import { bi } from '../lib/i18n'

const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е').trim()

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen, t } = useStore()
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!searchOpen) return
    document.documentElement.style.overflow = 'hidden'
    const id = setTimeout(() => input.current?.focus(), 50)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSearchOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(id)
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [searchOpen, setSearchOpen])

  const results = useMemo(() => {
    const n = norm(q)
    if (!n) return []
    return DISHES.filter((d) => {
      const c = categoryById(d.category)
      const hay = [d.name.ru, d.name.kz, d.name.en, d.description?.ru, d.description?.kz, d.description?.en, c.name.ru, c.name.kz, c.name.en].filter(Boolean).join(' ')
      return norm(hay).includes(n)
    })
  }, [q])

  if (!searchOpen) return null

  return createPortal(
    <div className="pt-safe fixed inset-0 z-[45] flex flex-col bg-cream" role="dialog" aria-modal="true" aria-label={t('search')}>
      <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-4 py-3">
        <label className="flex h-12 flex-1 items-center gap-2 rounded-full bg-card px-4 shadow-soft ring-1 ring-white/5 focus-within:ring-2 focus-within:ring-brand">
          <Search className="size-5 shrink-0 text-muted" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('searchPh')}
            enterKeyHint="search"
            className="h-full min-w-0 flex-1 bg-transparent text-base font-semibold outline-none focus-visible:outline-none placeholder:text-muted/70"
            aria-label={t('search')}
          />
          {q && (
            <button onClick={() => setQ('')} aria-label={t('clear')} className="grid size-8 place-items-center rounded-full text-muted">
              <X className="size-4" />
            </button>
          )}
        </label>
        <button
          onClick={() => { setSearchOpen(false); setQ('') }}
          className="h-12 px-2 text-sm font-bold text-ink"
        >
          {t('close')}
        </button>
      </div>
      <div className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto px-4 pb-28">
        {q && results.length === 0 && <p className="py-12 text-center font-bold text-muted">{t('nothing')}</p>}
        <div className="grid gap-3 md:grid-cols-2">
          {results.map((d) => (
            <ProductCard key={d.id} dish={d} />
          ))}
        </div>
        {!q && (
          <div className="flex flex-wrap gap-2 pt-2">
            {Array.from(new Set(DISHES.map((d) => d.category))).map((c) => (
              <button
                key={c}
                onClick={() => setQ(categoryById(c).name.en)}
                className="h-10 rounded-full bg-card px-4 text-sm font-bold ring-1 ring-white/5"
              >
                {bi(categoryById(c).name)}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
