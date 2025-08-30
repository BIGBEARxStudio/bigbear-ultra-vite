import styles from './ProductCard.module.scss'
import { motion } from 'framer-motion'

type Props = {
  id: string
  name: string
  price: number
  image: string
  onClick: () => void
}

export default function ProductCard({ id, name, price, image, onClick }: Props) {
  return (
    <motion.div
      layout
      whileHover={{ y: -6 }}
      className={`${styles.card} cursor-pointer`}
      onClick={onClick}
    >
      <div className={`${styles.imgWrap}`}>
        <img src={image} alt={name} className="w-3/4 h-auto object-contain drop-shadow-xl" />
      </div>
      <div className="p-4 flex items-center justify-between">
        <div>
          <div className="font-display text-lg text-cream">{name}</div>
          <div className="text-gold">R {price.toFixed(2)}</div>
        </div>
        <button className="px-3 py-1 rounded-xl border border-white/20 hover:bg-white/10 transition text-sm">
          View
        </button>
      </div>
    </motion.div>
  )
}
