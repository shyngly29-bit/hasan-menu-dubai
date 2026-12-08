import { useState } from 'react'
import { MessageCircle, ReceiptText, ShoppingBag, Trash2, X } from 'lucide-react'
import { CONFIG } from '../data/config'
import { EXTRAS } from '../data/menu'
import { useStore } from '../lib/store'
import { asset, formatPrice } from '../lib/utils'
import Sheet from './ui/Sheet'
import { Button } from './ui/button'
import QtyStepper from './QtyStepper'
import OrderSummary, { buildOrderText } from './OrderSummary'
import { bi } from '../lib/i18n'

export default function Cart() {
  const store = useStore()
  const { cartOpen, setCartOpen, lines, total, t, setQty, remove, clear, table } = store
  const [summary, setSummary] = useState(false)
  const close = () => setCartOpen(false)

  // Ссылка wa.me открывает чат с номером кафе и уже вписанным текстом заказа
  const waHref = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(buildOrderText(store))}`

  return (
    <>
      <Sheet open={cartOpen} onClose={close} label={t('cart')}>
        <div className="flex items-start gap-2 px-4 pt-8 pb-3 min-[380px]:px-5">
          <div className="min-w-0 flex-1">
            <h2 className="text-[30px] leading-none">{t('cart')}</h2>
            {table && (
              <span className="mt-1.5 inline-block rounded-full bg-gold px-2.5 py-1 text-xs text-night font-extrabold whitespace-nowrap">
                {t('table')}: {table}
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {lines.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clear} className="px-2.5 text-muted" aria-label={t('clear')}>
                <Trash2 className="size-4" /> <span className="hidden min-[400px]:inline">{t('clear')}</span>
              </Button>
            )}
            <Button variant="outline" size="icon" onClick={close} aria-label={t('close')}>
              <X className="size-5" />
            </Button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center py-14 text-center">
              <span className="grid size-20 place-items-center rounded-full bg-card shadow-soft">
                <ShoppingBag className="size-8 text-muted" />
              </span>
              <p className="mt-4 text-lg font-extrabold">{t('emptyCart')}</p>
              <p className="mt-1 text-sm text-muted">{t('emptyHint')}</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-2.5 pb-3">
              {lines.map((l) => (
                <li key={l.key} className="flex gap-3 rounded-[20px] bg-card p-2.5 shadow-soft">
                  <img src={asset(l.dish.image)} alt="" loading="lazy" className="size-[72px] shrink-0 rounded-2xl object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start gap-1">
                      <p className="min-w-0 flex-1 font-extrabold leading-tight">{bi(l.dish.name)}</p>
                      <button
                        onClick={() => remove(l.key)}
                        aria-label={`${t('remove')}: ${bi(l.dish.name)}`}
                        className="-mr-1 -mt-1 grid size-9 shrink-0 place-items-center rounded-full text-muted hover:text-brand"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    {l.extras.length > 0 && (
                      <p className="text-xs font-semibold text-brand">
                        + {l.extras.map((e) => bi(EXTRAS[e]?.name)).join(', ')}
                      </p>
                    )}
                    <p className="text-xs text-muted tabular-nums">
                      {formatPrice(l.unitPrice)} × {l.qty}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <span className="font-black whitespace-nowrap text-ink tabular-nums">{formatPrice(l.sum)}</span>
                      <QtyStepper value={l.qty} onChange={(v) => setQty(l.key, v)} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-white/5 px-5 pt-3">
            <div className="flex items-baseline justify-between">
              <span className="font-bold text-muted">{t('total')}</span>
              <span className="text-[28px] font-black tabular-nums">{formatPrice(total)}</span>
            </div>
            <div className="mt-3 flex flex-col gap-2">
              {CONFIG.whatsapp && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#1FA855] px-5 py-2 text-center text-[15px] leading-tight font-bold text-white shadow-[0_10px_24px_-10px_rgb(31_168_85/0.9)] transition active:scale-[0.96] hover:bg-[#178a45]"
                >
                  <MessageCircle className="size-5" /> {t('sendWa')}
                </a>
              )}
              <Button size="lg" variant="brand" onClick={() => setSummary(true)} className="h-auto min-h-14 py-2 text-[15px] leading-tight whitespace-normal">
                <ReceiptText className="size-5" /> {t('showCashier')}
              </Button>
              {CONFIG.whatsapp && <p className="text-center text-xs text-muted">{t('waNote')}</p>}
            </div>
          </div>
        )}
      </Sheet>
      {summary && <OrderSummary onClose={() => setSummary(false)} />}
    </>
  )
}
