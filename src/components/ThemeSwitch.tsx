import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const STORAGE_KEY = 'bb_theme'

export default function ThemeSwitch() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return saved === 'dark'
    return true
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem(STORAGE_KEY, 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem(STORAGE_KEY, 'light')
    }
  }, [dark])

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={() => setDark(d => !d)}
      className="rounded-2xl border border-white/15 px-3 py-1.5 text-sm bg-white/10 dark:bg-black/20 backdrop-blur-md hover:bg-white/20 transition"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {dark ? 'Dark' : 'Light'}
    </motion.button>
  )
}
