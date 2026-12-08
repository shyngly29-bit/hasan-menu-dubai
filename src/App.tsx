import { lazy, Suspense, useEffect, useState } from 'react'
import { StoreProvider } from './lib/store'
import Header from './components/Header'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import ProductBottomSheet from './components/ProductBottomSheet'
import Cart from './components/Cart'
import CartBar from './components/CartBar'
import SearchOverlay from './components/SearchOverlay'

const QRGenerator = lazy(() => import('./components/QRGenerator'))

const useHashRoute = () => {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useHashRoute()
  if (hash.startsWith('#/qr')) {
    return (
      <Suspense fallback={null}>
        <QRGenerator />
      </Suspense>
    )
  }
  return (
    <StoreProvider>
      <Header />
      <main>
        <Hero />
        <MenuSection />
      </main>
      <footer className="px-5 pt-8 pb-32 text-center text-xs text-muted">
        <p className="font-display text-2xl text-ink">Hasan</p>
        <p className="mt-1 uppercase tracking-[0.28em] text-brand">Family Café · Dubai</p>
        <p className="mt-3">All prices in AED, VAT included.</p>
        <p className="mt-4 text-[11px] text-muted/70">Demo QR menu · design &amp; development by DIAL Project</p>
      </footer>
      <CartBar />
      <ProductBottomSheet />
      <Cart />
      <SearchOverlay />
    </StoreProvider>
  )
}
