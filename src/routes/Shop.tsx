import { useState } from 'react'
import ProductCard from '@/components/ProductCard'
import PreorderModal from '@/components/PreorderModal'
import { HOODIES } from '@/lib/hoodies'

export default function Shop() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<{ id: string; name: string; price: number; image: string } | null>(null)

  return (
    <section className="py-10 sm:py-16">
      <h2 className="font-display text-3xl text-cream mb-6">Shop</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {HOODIES.map(h => (
          <ProductCard
            key={h.id}
            id={h.id}
            name={h.name}
            image={h.image}
            price={h.price}
            onClick={() => { setSelected(h); setOpen(true) }}
          />
        ))}
      </div>
      <PreorderModal open={open} onClose={() => setOpen(false)} product={selected} />
    </section>
  )
}
