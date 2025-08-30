import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <section className="py-10 sm:py-16 lg:py-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight text-cream"
          >
            From the <span className="text-gold">Block</span> to the <span className="text-gold">World</span>.
          </motion.h1>
          <p className="mt-4 text-cream/85 max-w-prose">
            Streetwear built in Pretoria, inspired by SA concrete, music and motion. Drop in, pick your hoodie, and join the family.
          </p>
          <div className="mt-8">
            <Link to="/shop" className="px-5 py-3 rounded-2xl bg-gold text-base font-medium hover:opacity-90">
              Browse Hoodies
            </Link>
          </div>
        </div>
        <div className="order-1 md:order-2 grid place-items-center">
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            src="/assets/mascot.svg"
            alt="BigBear Mascot"
            className="w-[78%] max-w-md drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
