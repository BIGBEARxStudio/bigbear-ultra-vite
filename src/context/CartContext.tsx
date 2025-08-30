import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type CartItem = {
  id: string
  name: string
  image: string
  price: number
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL'
  quantity: number
}

type CartContextType = {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string, size?: CartItem['size']) => void
  updateItem: (id: string, size: CartItem['size'], quantity: number) => void
  clear: () => void
  total: number
}

const CartContext = createContext<CartContextType | null>(null)

const LS_KEY = 'bb_cart_v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(LS_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(items))
  }, [items])

  const addItem: CartContextType['addItem'] = (item) => {
    setItems((prev) => {
      const idx = prev.findIndex(p => p.id === item.id && p.size === item.size)
      if (idx >= 0) {
        const copy = [...prev]
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + item.quantity }
        return copy
      }
      return [...prev, item]
    })
  }

  const removeItem: CartContextType['removeItem'] = (id, size) => {
    setItems((prev) => prev.filter(p => !(p.id === id && (size ? p.size === size : true))))
  }

  const updateItem: CartContextType['updateItem'] = (id, size, quantity) => {
    setItems((prev) => prev.map(p => (p.id === id && p.size === size) ? { ...p, quantity } : p))
  }

  const clear = () => setItems([])

  const total = useMemo(() => items.reduce((acc, it) => acc + it.price * it.quantity, 0), [items])

  const value = { items, addItem, removeItem, updateItem, clear, total }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
