import { useState } from 'react'
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { categories, marquee } from '../data'
import { Logo } from './shared'

const links = [
  { label: 'Track your order', href: '#footer' },
  { label: 'About Us', href: '#our-story' },
  { label: 'Contact Us', href: '#footer' },
  { label: "FAQ's", href: '#footer' },
]

export default function Header() {
  const { count, setOpen } = useCart()
  const [menu, setMenu] = useState(false)

  return (
    <>
      <div className="overflow-hidden bg-ink py-2.5 text-cream" data-testid="announcement-bar">
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {[0, 1].map(k => (
            <div key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
              {marquee.map((m, i) => (
                <span key={i} className="flex items-center">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em]">{m}</span>
                  <Heart className="mx-8 h-2.5 w-2.5 fill-brand text-brand" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/90 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" data-testid="main-nav">
            <div className="group relative">
              <button className="flex items-center gap-1 text-sm font-bold" data-testid="nav-shop-for">
                Shop For
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-1/2 top-full z-10 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="w-52 rounded-2xl border border-ink/5 bg-white p-2 shadow-xl shadow-ink/10">
                  {categories.map(c => (
                    <a
                      key={c.slug}
                      href="#hottest-picks"
                      data-testid={`nav-${c.slug}`}
                      className="block rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-cream"
                    >
                      {c.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            {links.map(l => (
              <a key={l.label} href={l.href} className="text-sm font-bold transition-colors hover:text-brand" data-testid={`nav-link-${l.label.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <label className="hidden items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 md:flex">
              <Search className="h-4 w-4 text-ink/40" />
              <input
                placeholder="Search products"
                data-testid="search-input"
                className="w-32 bg-transparent text-sm outline-none placeholder:text-ink/35 lg:w-44"
              />
            </label>
            <button
              aria-label="Account"
              data-testid="account-button"
              className="hidden h-10 w-10 place-items-center rounded-full transition-colors hover:bg-ink/5 sm:grid"
            >
              <User className="h-5 w-5" />
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open cart"
              data-testid="cart-button"
              className="relative grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-ink/5"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span
                  data-testid="cart-count"
                  className="absolute -right-0.5 -top-0.5 grid h-5 min-w-[20px] place-items-center rounded-full bg-brand px-1 text-[10px] font-extrabold text-white"
                >
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenu(m => !m)}
              aria-label="Menu"
              data-testid="mobile-menu-button"
              className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-ink/5 lg:hidden"
            >
              {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menu && (
          <div className="border-t border-ink/10 bg-cream px-6 py-4 lg:hidden" data-testid="mobile-menu">
            {categories.map(c => (
              <a key={c.slug} href="#hottest-picks" onClick={() => setMenu(false)} className="block py-2 text-sm font-bold">
                {c.name}
              </a>
            ))}
            {links.map(l => (
              <a key={l.label} href={l.href} className="block py-2 text-sm font-semibold text-ink/70">
                {l.label}
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  )
}
