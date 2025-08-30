import { useCart } from '@/context/CartContext'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/db'

export default function Cart() {
  const { items, removeItem, updateItem, total, clear } = useCart()
  const [paid, setPaid] = useState<boolean | null>(null)
  const hoodieIds = useMemo(() => Array.from(new Set(items.map(i => i.id))), [items])

  useEffect(() => {
    let cancelled = false
    async function checkPaid() {
      if (hoodieIds.length === 0) { setPaid(null); return }
      const { data, error } = await supabase
        .from('hoodie_preorders')
        .select('hoodie_id, paid')
        .in('hoodie_id', hoodieIds)

      if (cancelled) return
      if (error) { setPaid(false); return }
      if (!data || data.length === 0) { setPaid(false); return }

      const allPaid = hoodieIds.every(id => data.some(d => d.hoodie_id === id && d.paid === true))
      setPaid(allPaid)
    }
    checkPaid()
    return () => { cancelled = true }
  }, [hoodieIds])

  return (
    <section className="py-10 sm:py-16">
      <h2 className="font-display text-3xl text-cream mb-6">Your Cart</h2>
      {items.length === 0 ? (
        <div className="text-cream/80">Cart is empty.</div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {items.map((it) => (
              <motion.div
                key={`${it.id}-${it.size}`}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.25 }}
                className="glass rounded-2xl p-4 flex items-center gap-4"
              >
                <img src={it.image} alt={it.name} className="w-20 h-20 object-contain rounded-xl bg-white/5" />
                <div className="flex-1">
                  <div className="font-display text-cream">{it.name}</div>
                  <div className="text-cream/80 text-sm">Size: {it.size}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => updateItem(it.id, it.size, Math.max(1, it.quantity-1))} className="w-8 h-8 rounded-lg border border-white/20 hover:bg-white/10">-</button>
                    <span className="min-w-8 text-center">{it.quantity}</span>
                    <button onClick={() => updateItem(it.id, it.size, it.quantity+1)} className="w-8 h-8 rounded-lg border border-white/20 hover:bg-white/10">+</button>
                  </div>
                </div>
                <div className="text-gold font-medium">R {(it.price * it.quantity).toFixed(2)}</div>
                <button onClick={() => removeItem(it.id, it.size)} className="ml-2 px-3 py-2 rounded-xl border border-white/20 hover:bg-white/10">Remove</button>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="flex items-center justify-between pt-4">
            <div className="text-cream/80">Total</div>
            <div className="text-gold font-bold">R {total.toFixed(2)}</div>
          </div>

          <div className="flex justify-end gap-3">
            <button onClick={clear} className="px-3 py-2 rounded-xl border border-white/20 hover:bg-white/10">Clear</button>
            {paid === null ? (
              <div className="px-4 py-2 rounded-xl bg-gold/50 text-base">Checking…</div>
            ) : paid ? (
              <div className="px-4 py-2 rounded-xl bg-green-600 text-base text-white">✅ Order Paid</div>
            ) : (
              <div className="px-4 py-2 rounded-xl bg-red-600 text-base text-white">❌ Awaiting Payment</div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
