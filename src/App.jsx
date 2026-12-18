import { useEffect, Component } from 'react'
import Lenis from 'lenis'
import { Toaster } from 'sonner'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import HeroSlideshow from './components/HeroSlideshow'
import CategoryTiles from './components/CategoryTiles'
import HottestPicks from './components/HottestPicks'
import BrandsPrice from './components/BrandsPrice'
import StorySections from './components/StorySections'
import PressReviews from './components/PressReviews'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'

class ErrorBoundary extends Component {
  state = { err: false }
  static getDerivedStateFromError() {
    return { err: true }
  }
  render() {
    return this.state.err ? (
      <div className="grid min-h-screen place-items-center text-center">
        <p className="font-bold">Something went wrong. Please refresh the page.</p>
      </div>
    ) : (
      this.props.children
    )
  }
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 })
    let raf
    const loop = t => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <ErrorBoundary>
      <CartProvider>
        <Header />
        <main>
          <HeroSlideshow />
          <CategoryTiles />
          <HottestPicks />
          <BrandsPrice />
          <StorySections />
          <PressReviews />
        </main>
        <Footer />
        <CartDrawer />
        <Toaster position="bottom-center" richColors />
      </CartProvider>
    </ErrorBoundary>
  )
}
