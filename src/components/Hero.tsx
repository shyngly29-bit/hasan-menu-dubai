import { ChevronDown } from 'lucide-react'
import { SHOWCASE_IDS, dishById, type Dish } from '../data/menu'
import { useStore } from '../lib/store'
import DishOrbitCarousel from './DishOrbitCarousel'

const showcase = SHOWCASE_IDS.map(dishById).filter(Boolean) as Dish[]

export default function Hero() {
  const { t } = useStore()
  return (
    <div className="hero-bg hero-wrap">
    <div className="px-5 pt-7 pb-1 text-center text-white">
      <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-brand">Doner · Burgers · Pizza · Sushi · Chicken</p>
      <h2 className="mt-2 text-[40px] leading-[1.02] text-ink min-[400px]:text-[46px] md:text-6xl">
        Big flavour.<br /><em className="text-gold">Exceptional</em> taste.
      </h2>
      <p className="mx-auto mt-2.5 max-w-xs text-[13px] leading-snug text-muted">Find your next favourite — order from your table in seconds.</p>
    </div>
    <DishOrbitCarousel
      dishes={showcase}
      variant="hero"
      footer={
        <a
          href="#menu"
          className="mx-auto mt-3 flex h-11 w-fit items-center gap-2 rounded-full px-4 text-sm font-bold text-white/80 transition hover:text-white"
        >
          {t('openMenu')} <ChevronDown className="size-4 motion-safe:animate-bounce" />
        </a>
      }
    />
    </div>
  )
}
