import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Plus, Star } from 'lucide-react'
import { toast } from 'sonner'
import { products, tabs } from '../data'
import { inr, useCart } from '../context/CartContext'
import { Reveal, SectionTitle } from './shared'

function ProductCard({ p, idx }) {
  const { add } = useCart()
  const [wish, setWish] = useState(false)
  const buy = () => {
    add(p)
    toast.success(`${p.name} added to cart`)
  }

  return (
    <Reveal delay={(idx % 4) * 0.06}>
      <div className="group">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
          {p.off > 0 && (
            <span data-testid={`badge-${p.id}`} className="absolute left-3 top-3 z-10 rounded-full bg-brand px-2.5 py-1 text-[11px] font-extrabold text-white">
              {p.off}% Off
            </span>
          )}
          <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
          {p.hover && (
            <img
              src={p.hover}
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          <span data-testid={`rating-${p.id}`} className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold shadow-sm">
            <Star className="h-3 w-3 fill-brand text-brand" />
            {p.rating}
          </span>
          <button
            onClick={buy}
            data-testid={`quick-add-${p.id}`}
            aria-label={`Add ${p.name} to cart`}
            className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-ink text-cream opacity-0 transition-all duration-300 hover:bg-brand group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink/45">{p.vendor}</p>
            <h3 className="mt-0.5 truncate text-sm font-extrabold sm:text-base">{p.name}</h3>
            <p className="mt-1 line-clamp-2 text-xs text-ink/55 sm:text-sm">{p.desc}</p>
            <p className="mt-1.5 flex items-baseline gap-2">
              <span data-testid={`price-${p.id}`} className={`text-sm font-extrabold sm:text-base ${p.compare ? 'text-brand' : 'text-ink'}`}>
                {inr(p.price)}
              </span>
              {p.compare && <span className="text-xs text-ink/40 line-through sm:text-sm">{inr(p.compare)}</span>}
            </p>
          </div>
          <button
            onClick={() => setWish(w => !w)}
            data-testid={`wishlist-${p.id}`}
            aria-label={`Wishlist ${p.name}`}
            className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 bg-white transition-colors hover:border-brand"
          >
            <Heart className={`h-4 w-4 transition-colors ${wish ? 'fill-brand text-brand' : 'text-ink/60'}`} />
          </button>
        </div>
        <button
          onClick={buy}
          data-testid={`add-to-cart-${p.id}`}
          className="mt-3 w-full rounded-full bg-ink py-2.5 text-sm font-bold text-cream transition-all hover:bg-brand active:scale-95"
        >
          Add to cart
        </button>
      </div>
    </Reveal>
  )
}

export default function HottestPicks() {
  const [tab, setTab] = useState('best-seller')
  const list = useMemo(() => products.filter(p => p.tags.includes(tab)), [tab])

  return (
    <section id="hottest-picks" className="container py-14 sm:py-20" data-testid="hottest-picks">
      <div className="flex flex-col items-center gap-8">
        <SectionTitle>Hottest Picks</SectionTitle>
        <Reveal className="flex flex-wrap justify-center gap-2">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              data-testid={`tab-${t.id}`}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                tab === t.id ? 'bg-ink text-cream' : 'bg-white text-ink/70 hover:bg-ink/5'
              }`}
            >
              {t.name}
            </button>
          ))}
        </Reveal>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4"
        >
          {list.map((p, idx) => (
            <ProductCard key={p.id} p={p} idx={idx} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
