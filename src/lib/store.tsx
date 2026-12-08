import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { DISHES, EXTRAS, type Dish } from '../data/menu'
import { translate, type TKey } from './i18n'
import { storage } from './utils'

export interface CartLine {
  key: string
  dishId: string
  qty: number
  extras: string[]
}

export interface ResolvedLine extends CartLine {
  dish: Dish
  unitPrice: number
  sum: number
}

interface Store {
  t: (k: TKey) => string
  table: string | null
  lines: ResolvedLine[]
  count: number
  total: number
  add: (dishId: string, qty?: number, extras?: string[]) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
  qtyOf: (dishId: string) => number
  openDish: Dish | null
  setOpenDish: (d: Dish | null) => void
  cartOpen: boolean
  setCartOpen: (v: boolean) => void
  searchOpen: boolean
  setSearchOpen: (v: boolean) => void
}

const Ctx = createContext<Store | null>(null)
const CART_KEY = 'hasan-cart-v1'

const lineKey = (dishId: string, extras: string[]) => [dishId, ...[...extras].sort()].join('|')

function readTable(): string | null {
  const p = new URLSearchParams(window.location.search).get('table')
  if (p && /^[\w-]{1,10}$/.test(p)) {
    try { sessionStorage.setItem('hasan-table', p) } catch { /* ignore */ }
    return p
  }
  try { return sessionStorage.getItem('hasan-table') } catch { return null }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<CartLine[]>(() =>
    storage.get<CartLine[]>(CART_KEY, []).filter((l) => DISHES.some((d) => d.id === l.dishId)),
  )
  const [table] = useState(readTable)
  const [openDish, setOpenDish] = useState<Dish | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => storage.set(CART_KEY, raw), [raw])

  const add = useCallback((dishId: string, qty = 1, extras: string[] = []) => {
    const key = lineKey(dishId, extras)
    setRaw((prev) => {
      const ex = prev.find((l) => l.key === key)
      if (ex) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
      return [...prev, { key, dishId, qty, extras }]
    })
  }, [])
  const setQty = useCallback((key: string, qty: number) => {
    setRaw((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l)),
    )
  }, [])
  const remove = useCallback((key: string) => setRaw((p) => p.filter((l) => l.key !== key)), [])
  const clear = useCallback(() => setRaw([]), [])

  const value = useMemo<Store>(() => {
    const lines = raw.map((l) => {
      const dish = DISHES.find((d) => d.id === l.dishId)!
      const unitPrice = dish.price + l.extras.reduce((s, e) => s + (EXTRAS[e]?.price ?? 0), 0)
      return { ...l, dish, unitPrice, sum: unitPrice * l.qty }
    })
    return {
      t: (k) => translate(k),
      table,
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.sum, 0),
      add, setQty, remove, clear,
      qtyOf: (id) => lines.filter((l) => l.dishId === id).reduce((s, l) => s + l.qty, 0),
      openDish, setOpenDish, cartOpen, setCartOpen, searchOpen, setSearchOpen,
    }
  }, [raw, table, add, setQty, remove, clear, openDish, cartOpen, searchOpen])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useStore = () => {
  const s = useContext(Ctx)
  if (!s) throw new Error('StoreProvider missing')
  return s
}
