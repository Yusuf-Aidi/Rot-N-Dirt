'use client'
import { createContext, useContext, useEffect, useState } from 'react'

const Ctx = createContext(null)
export const useCart = () => useContext(Ctx)

export default function Providers({ children }) {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem('cart')) || [])
    } catch {}
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem('cart', JSON.stringify(items))
      } catch {}
    }
  }, [items, ready])

  const key = (i) => i.slug + i.size + i.color
  const add = (p) => {
    setItems((c) =>
      c.some((i) => key(i) === key(p))
        ? c.map((i) => (key(i) === key(p) ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { ...p, qty: 1 }]
    )
    setOpen(true)
  }
  const change = (p, d) =>
    setItems((c) =>
      c
        .map((i) => (key(i) === key(p) ? { ...i, qty: i.qty + d } : i))
        .filter((i) => i.qty > 0)
    )
  const clear = () => {
    setItems([])
    try {
      localStorage.removeItem('cart')
    } catch {}
  }

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <Ctx.Provider
      value={{ items, add, change, clear, subtotal, count, open, setOpen, key }}
    >
      {children}
    </Ctx.Provider>
  )
}
