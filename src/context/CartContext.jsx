import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const Ctx = createContext(null)

export const inr = n => '₹' + n.toLocaleString('en-IN')

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ld-cart')) || []
    } catch {
      return []
    }
  })
  const [open, setOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('ld-cart', JSON.stringify(items))
  }, [items])

  const add = p =>
    setItems(v => {
      const f = v.find(i => i.id === p.id)
      return f
        ? v.map(i => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...v, { id: p.id, name: p.name, vendor: p.vendor, price: p.price, image: p.image, qty: 1 }]
    })
  const setQty = (id, q) =>
    setItems(v => (q <= 0 ? v.filter(i => i.id !== id) : v.map(i => (i.id === id ? { ...i, qty: q } : i))))
  const remove = id => setItems(v => v.filter(i => i.id !== id))

  const { count, subtotal } = useMemo(
    () => ({
      count: items.reduce((a, i) => a + i.qty, 0),
      subtotal: items.reduce((a, i) => a + i.qty * i.price, 0),
    }),
    [items]
  )

  return <Ctx.Provider value={{ items, add, setQty, remove, count, subtotal, open, setOpen }}>{children}</Ctx.Provider>
}

export const useCart = () => useContext(Ctx)
