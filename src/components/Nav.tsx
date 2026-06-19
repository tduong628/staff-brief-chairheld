import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => setScrolled(v > 0.02))
    return unsub
  }, [scrollYProgress])

  const scaleX = prefersReducedMotion ? 1 : scrollYProgress

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(250, 247, 242, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '0.5px solid #E5D8CF' : 'none',
      }}
    >
      <motion.div
        className="h-0.5 bg-terracotta origin-left progress-bar"
        style={{ scaleX }}
      />
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-ivory"
            style={{ background: '#E8714A' }}
          >
            YCH
          </div>
          <span className="font-sans font-700 text-sm text-espresso tracking-tight">
            Your Chair, Held
          </span>
        </div>

        <div className="hidden md:flex items-center gap-2">
          {['The Offer', 'The Rules', 'Commission', 'Delivery'].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase().replace(/\s/g, '-')}`}
              className="text-xs font-medium text-taupe hover:text-espresso transition-colors px-3 py-1.5 rounded-full hover:bg-surface"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span
            className="text-xs font-medium px-3 py-1 rounded-full"
            style={{ background: '#F0E8DF', color: '#9B7D70' }}
          >
            Deluxe
          </span>
          <span
            className="text-xs font-medium px-3 py-1 rounded-full"
            style={{ background: '#2D1F18', color: '#FAF7F2' }}
          >
            Zen
          </span>
        </div>
      </nav>
    </header>
  )
}
