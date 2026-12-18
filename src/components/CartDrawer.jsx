import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { toast } from 'sonner'
import { inr, useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { items, setQty, remove, count, subtotal, open, setOpen } = useCart()

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] bg-ink/50 backdrop-blur-sm"
            data-testid="cart-overlay"
          />
          <motion.aside
            key="panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
            data-testid="cart-drawer"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="text-lg font-extrabold" data-testid="cart-title">
                Your Cart ({count})
              </h2>
              <button onClick={() => setOpen(false)} aria-label="Close cart" data-testid="cart-close" className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-ink/5">
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center" data-testid="cart-empty">
                <ShoppingBag className="h-10 w-10 text-ink/25" />
                <p className="font-bold">Your cart is empty</p>
                <button onClick={() => setOpen(false)} data-testid="cart-empty-start" className="rounded-full bg-ink px-6 py-2.5 text-sm font-bold text-cream transition-colors hover:bg-brand">
                  Start shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-5 overflow-y-auto px-6 py-4" data-testid="cart-items">
                  {items.map(i => (
                    <div key={i.id} className="flex gap-4" data-testid="cart-item">
                      <img src={i.image} alt={i.name} className="h-20 w-20 rounded-xl bg-white object-cover" />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-extrabold leading-snug">{i.name}</p>
                          <button onClick={() => remove(i.id)} aria-label={`Remove ${i.name}`} data-testid={`cart-remove-${i.id}`} className="transition-colors hover:text-brand">
                            <Trash2 className="h-4 w-4 text-ink/40" />
                          </button>
                        </div>
                        <p className="text-xs text-ink/45">{i.vendor}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-3 rounded-full border border-ink/15 px-2.5 py-1">
                            <button onClick={() => setQty(i.id, i.qty - 1)} aria-label="Decrease quantity" data-testid={`cart-dec-${i.id}`} className="transition-colors hover:text-brand">
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span data-testid={`cart-qty-${i.id}`} className="w-4 text-center text-sm font-bold">
                              {i.qty}
                            </span>
                            <button onClick={() => setQty(i.id, i.qty + 1)} aria-label="Increase quantity" data-testid={`cart-inc-${i.id}`} className="transition-colors hover:text-brand">
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p data-testid={`cart-line-total-${i.id}`} className="text-sm font-extrabold">
                            {inr(i.price * i.qty)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-4 border-t border-ink/10 px-6 py-5">
                  <div className="flex justify-between text-base font-extrabold">
                    <span>Subtotal</span>
                    <span data-testid="cart-subtotal">{inr(subtotal)}</span>
                  </div>
                  <p className="text-xs text-ink/50">100% discreet packaging. No branding, no hints.</p>
                  <button
                    onClick={() => toast('Demo store — checkout not wired yet')}
                    data-testid="checkout-button"
                    className="w-full rounded-full bg-brand py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-brand-dark"
                  >
                    Checkout
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
