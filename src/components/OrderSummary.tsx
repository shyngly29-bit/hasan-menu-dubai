import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft } from 'lucide-react'
import { EXTRAS } from '../data/menu'
import { CONFIG } from '../data/config'
import { useStore } from '../lib/store'
import { formatPrice } from '../lib/utils'
import { Button } from './ui/button'
import { bi } from '../lib/i18n'

type S = ReturnType<typeof useStore>

/** Текст заказа для WhatsApp */
export function buildOrderText({ lines, total, table, t }: S) {
  const rows = lines.map((l, i) => {
    const ex = l.extras.length ? `\n    + ${l.extras.map((e) => bi(EXTRAS[e]?.name)).join(', ')}` : ''
    return `${i + 1}. *${bi(l.dish.name)}* × ${l.qty} — ${formatPrice(l.sum)}${ex}`
  })
  const count = lines.reduce((s, l) => s + l.qty, 0)
  return [
    `*${CONFIG.name}*`,
    t('hello'),
    '*New order:*',
    table ? `*${t('table')}: ${table}*` : '',
    '',
    ...rows,
    '',
    `${t('total')} (${count} ${t('pcs')}): *${formatPrice(total)}*`,
  ].filter((r, i, a) => r !== '' || (i > 0 && a[i - 1] !== '')).join('\n')
}

/** Экран «показать кассиру»: крупный, читаемый с расстояния список заказа */
export default function OrderSummary({ onClose }: { onClose: () => void }) {
  const { lines, total, table, t } = useStore()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    <div className="pt-safe fixed inset-0 z-[60] flex flex-col bg-card" role="dialog" aria-modal="true" aria-label={t('yourOrder')}>
      <div className="flex items-center gap-3 bg-night px-4 py-3 text-white">
        <Button variant="glass" size="icon" onClick={onClose} aria-label={t('back')}>
          <ArrowLeft className="size-5" />
        </Button>
        <span className="flex flex-col leading-none"><span className="font-display text-[26px] text-ink">Hasan</span><span className="mt-0.5 text-[8.5px] font-bold uppercase tracking-[0.3em] text-brand">Family Café · Dubai</span></span>
        {table && (
          <span className="ml-auto rounded-2xl bg-gold px-4 py-2 text-center text-night">
            <span className="block text-[10px] font-bold uppercase tracking-wider">{t('table')}</span>
            <span className="block text-2xl leading-none font-black">{table}</span>
          </span>
        )}
      </div>
      <div className="flex-1 overflow-y-auto px-5 py-5">
        <h2 className="text-4xl">{t('yourOrder')}</h2>
        <p className="mt-1 text-sm text-muted">{t('showHint')}</p>
        <ol className="mt-5 divide-y divide-black/10">
          {lines.map((l) => (
            <li key={l.key} className="flex items-start gap-3 py-3.5">
              <span className="grid h-10 min-w-10 place-items-center rounded-xl bg-raised px-2 text-lg font-black text-white tabular-nums">
                {l.qty}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xl leading-tight font-extrabold">{bi(l.dish.name)}</p>
                {l.extras.length > 0 && (
                  <p className="text-base font-bold text-brand">+ {l.extras.map((e) => bi(EXTRAS[e]?.name)).join(', ')}</p>
                )}
              </div>
              <span className="pt-1 text-lg font-extrabold whitespace-nowrap tabular-nums">{formatPrice(l.sum)}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="pb-safe flex items-baseline justify-between border-t-4 border-brand px-5 pt-4">
        <span className="text-xl font-bold">{t('total')}</span>
        <span className="text-4xl font-black text-brand tabular-nums">{formatPrice(total)}</span>
      </div>
    </div>,
    document.body,
  )
}
