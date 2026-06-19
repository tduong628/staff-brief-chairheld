import { useRef, useEffect } from 'react'
import { motion, useInView, useMotionValue, animate, useReducedMotion } from 'framer-motion'

function AnimatedNumber({ target, prefix = '', suffix = '', decimals = 0 }: {
  target: number
  prefix?: string
  suffix?: string
  decimals?: number
}) {
  const val = useMotionValue(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    const controls = animate(val, target, {
      duration: reduced ? 0 : 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) {
          ref.current.textContent =
            prefix + v.toFixed(decimals) + suffix
        }
      },
    })
    return controls.stop
  }, [inView, target, val, prefix, suffix, decimals, reduced])

  return <span ref={ref}>{prefix}0{suffix}</span>
}

export default function Commission() {
  const reduced = useReducedMotion()

  const fadeUp = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
        }

  return (
    <section id="commission" className="py-24 px-6" style={{ background: '#FAF7F2' }}>
      <div className="max-w-6xl mx-auto">
        <motion.p className="section-label mb-3" {...fadeUp(0)}>
          Commission — Version A
        </motion.p>
        <motion.h2
          className="serif font-semibold text-espresso mb-4"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}
          {...fadeUp(0.05)}
        >
          You earn more
          <br />
          <span style={{ color: '#E8714A', fontStyle: 'italic' }}>when they come back.</span>
        </motion.h2>
        <motion.p
          className="text-taupe text-lg max-w-xl leading-relaxed mb-12"
          {...fadeUp(0.1)}
        >
          Version A means the free add-on is included in your commission base.
          We pay you to pamper them. That is how you actually make the experience count.
        </motion.p>

        {/* Receipt card */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 mb-8"
          {...fadeUp(0.15)}
        >
          {/* The math */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: '1px solid #E5D8CF' }}
          >
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{ background: '#2D1F18' }}
            >
              <span className="text-ivory font-bold text-sm tracking-wide">A win-back visit</span>
              <span className="text-taupe text-xs">Example: mani-pedi</span>
            </div>

            <div className="p-6 space-y-3" style={{ background: '#FAF7F2' }}>
              <div className="flex justify-between items-center text-sm">
                <span className="text-taupe">Mani-pedi service</span>
                <span className="font-medium text-espresso">$70.00</span>
              </div>
              <div
                className="flex justify-between items-center text-sm px-3 py-2 rounded-lg"
                style={{ background: '#F2C4AD' }}
              >
                <span className="text-espresso font-medium">+ Welcome-back add-on (eyebrow shape)</span>
                <span className="font-bold text-terracotta">+ $14.00</span>
              </div>
              <div
                className="flex justify-between items-center text-sm pt-2"
                style={{ borderTop: '0.5px solid #E5D8CF' }}
              >
                <span className="text-taupe">Commission base (Ver. A)</span>
                <span className="font-semibold text-espresso">$84.00</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-taupe">Your 60% commission</span>
                <span
                  className="font-bold text-lg"
                  style={{ color: '#E8714A' }}
                >
                  $50.40
                </span>
              </div>
              <div
                className="flex justify-between items-center text-xs pt-2"
                style={{ borderTop: '0.5px solid #E5D8CF', color: '#9B7D70' }}
              >
                <span>Client pays</span>
                <span>$70.00</span>
              </div>
              <div className="flex justify-between items-center text-xs" style={{ color: '#9B7D70' }}>
                <span>Salon keeps</span>
                <span>~$17.60</span>
              </div>
            </div>
          </div>

          {/* Comparison */}
          <div className="flex flex-col gap-4">
            <div
              className="rounded-2xl p-6 flex-1"
              style={{ background: '#F5EFE7', border: '0.5px solid #E5D8CF' }}
            >
              <p className="text-xs font-bold tracking-widest uppercase text-taupe mb-4">
                Without the win-back offer
              </p>
              <div className="flex items-end gap-2 mb-2">
                <span
                  className="serif font-semibold"
                  style={{ fontSize: '2.5rem', color: '#9B7D70', lineHeight: 1 }}
                >
                  $42
                </span>
                <span className="text-taupe text-sm mb-1">/ visit</span>
              </div>
              <p className="text-xs text-taupe">60% of $70 service ticket</p>
            </div>

            <div
              className="rounded-2xl p-6 flex-1"
              style={{ background: '#E8714A' }}
            >
              <p
                className="text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: 'rgba(250,247,242,0.7)' }}
              >
                With Version A win-back
              </p>
              <div className="flex items-end gap-2 mb-2">
                <span
                  className="serif font-semibold text-ivory"
                  style={{ fontSize: '2.5rem', lineHeight: 1 }}
                >
                  <AnimatedNumber target={50.40} prefix="$" decimals={2} />
                </span>
                <span className="text-ivory text-sm mb-1 opacity-80">/ visit</span>
              </div>
              <p className="text-xs" style={{ color: 'rgba(250,247,242,0.7)' }}>60% of $84 commission base</p>
              <div
                className="mt-4 px-3 py-2 rounded-lg flex items-center justify-between"
                style={{ background: 'rgba(0,0,0,0.15)' }}
              >
                <span className="text-xs text-ivory font-medium">You earn more</span>
                <span className="text-sm font-bold text-ivory">+$8.40 per win-back</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key principle */}
        <motion.blockquote
          className="serif text-espresso relative pl-6"
          style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', lineHeight: 1.4, fontStyle: 'italic' }}
          {...fadeUp(0.2)}
        >
          <span
            className="absolute left-0 top-0 w-1 h-full rounded-full"
            style={{ background: '#E8714A' }}
          />
          "We pay you extra because we need you to genuinely care. A returning client who feels
          pampered becomes a client who never leaves again."
          <footer className="mt-4 not-italic">
            <span className="text-xs font-bold text-terracotta tracking-widest uppercase">John Duong</span>
            <span className="text-xs text-taupe ml-2">Owner, Deluxe + Zen Nail Spa</span>
          </footer>
        </motion.blockquote>
      </div>
    </section>
  )
}
