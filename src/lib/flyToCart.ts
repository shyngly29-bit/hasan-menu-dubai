import gsap from 'gsap'
import { prefersReducedMotion } from './utils'

/** Короткая анимация: миниатюра блюда летит к кнопке корзины */
export function flyToCart(from: HTMLElement | null, src: string) {
  const target = document.getElementById('cart-target')
  if (!target) return
  const bump = () =>
    gsap.fromTo(target, { scale: 1 }, { scale: 1.08, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' })
  if (!from || prefersReducedMotion()) return void bump()

  const a = from.getBoundingClientRect()
  const b = target.getBoundingClientRect()
  const size = 56
  const el = document.createElement('img')
  el.src = src
  el.alt = ''
  Object.assign(el.style, {
    position: 'fixed', left: `${a.left + a.width / 2 - size / 2}px`, top: `${a.top + a.height / 2 - size / 2}px`,
    width: `${size}px`, height: `${size}px`, borderRadius: '50%', objectFit: 'cover', zIndex: '80',
    pointerEvents: 'none', boxShadow: '0 10px 24px rgba(0,0,0,.25)', border: '3px solid #fff',
  })
  document.body.appendChild(el)
  const dx = b.left + 36 - (a.left + a.width / 2)
  const dy = b.top + b.height / 2 - (a.top + a.height / 2)
  gsap.timeline({ onComplete: () => { el.remove(); bump() } })
    .to(el, { x: dx, duration: 0.6, ease: 'power1.inOut' }, 0)
    .to(el, { y: dy, duration: 0.6, ease: 'back.in(1.4)' }, 0)
    .to(el, { scale: 0.35, opacity: 0.6, duration: 0.6, ease: 'power2.in' }, 0)
}
