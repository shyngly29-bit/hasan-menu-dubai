import { Search } from 'lucide-react'
import { useStore } from '../lib/store'
import { Button } from './ui/button'

export default function Header() {
  const { t, table, setSearchOpen } = useStore()
  return (
    <header className="pt-safe border-b border-white/[0.06] bg-night text-white">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
        <h1 className="mr-auto">
          <span className="flex flex-col leading-none">
            <span className="font-display text-[30px] text-ink min-[380px]:text-[34px]">Hasan</span>
            <span className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.32em] text-brand">Family Café · Dubai</span>
          </span>
        </h1>
        {table && (
          <span className="hidden rounded-full bg-white/10 px-3 py-2 text-xs font-bold text-gold min-[380px]:inline">
            {t('table')} {table}
          </span>
        )}
        <Button variant="glass" size="icon" aria-label={t('search')} onClick={() => setSearchOpen(true)}>
          <Search className="size-5" />
        </Button>
      </div>
    </header>
  )
}
