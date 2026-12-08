import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { cn, prefersReducedMotion } from '../../lib/utils'

interface Props {
  open: boolean
  onClose: () => void
  label: string
  children: ReactNode
  className?: string
}

let locks = 0
const lockScroll = (on: boolean) => {
  locks += on ? 1 : -1
  document.documentElement.style.overflow = locks > 0 ? 'hidden' : ''
}

/** Мобильная нижняя панель (Bottom Sheet): выезжает снизу, закрывается свайпом вниз, Esc или тапом по фону */
export default function Sheet({ open, onClose, label, children, className }: Props) {
  const [mounted, setMounted] = useState(open)
  const panel = useRef<HTMLDivElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const drag = useRef<{ y: number; dy: number } | null>(null)

  useEffect(() => {
    if (open) setMounted(true)
  }, [open])

  useLayoutEffect(() => {
    if (!mounted || !panel.current || !overlay.current) return
    const d = prefersReducedMotion() ? 0 : 1
    if (open) {
      gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.25 * d })
      gsap.fromTo(panel.current, { yPercent: 100 }, { yPercent: 0, y: 0, duration: 0.45 * d, ease: 'expo.out' })
    } else {
      gsap.to(overlay.current, { opacity: 0, duration: 0.2 * d })
      gsap.to(panel.current, { yPercent: 100, duration: 0.3 * d, ease: 'power3.in', onComplete: () => setMounted(false) })
    }
  }, [open, mounted])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    panel.current?.focus()
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!mounted) return null

  const onDown = (e: React.PointerEvent) => {
    drag.current = { y: e.clientY, dy: 0 }
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !panel.current) return
    drag.current.dy = Math.max(0, e.clientY - drag.current.y)
    gsap.set(panel.current, { y: drag.current.dy })
  }
  const onUp = () => {
    if (!drag.current || !panel.current) return
    if (drag.current.dy > 90) onClose()
    else gsap.to(panel.current, { y: 0, duration: 0.25, ease: 'power2.out' })
    drag.current = null
  }

  return createPortal(
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={label}>
      <div ref={overlay} className="absolute inset-0 bg-night/65" onClick={onClose} />
      <div
        ref={panel}
        tabIndex={-1}
        className={cn(
          'pb-safe absolute inset-x-0 bottom-0 mx-auto flex max-h-[92dvh] max-w-xl flex-col overflow-hidden rounded-t-[28px] bg-cream shadow-lift outline-none',
          className,
        )}
      >
        <div
          className="absolute inset-x-0 top-0 z-20 flex h-7 cursor-grab touch-none justify-center pt-2.5"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          aria-hidden
        >
          <span className="h-1.5 w-11 rounded-full bg-black/25 mix-blend-multiply" />
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}
