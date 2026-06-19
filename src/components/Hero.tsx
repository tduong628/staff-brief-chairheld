import { motion, useReducedMotion } from 'framer-motion'

const base = import.meta.env.BASE_URL

export default function Hero() {
  const reduced = useReducedMotion()

  const fadeUp = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
        }

  return (
    <section
      className="relative min-h-[100dvh] flex flex-col justify-end pb-16 px-6 pt-24"
      style={{ background: 'linear-gradient(160deg, #FAF7F2 55%, #F0E8DF 100%)' }}
    >
      {/* Background image — filled by Lens */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${base}hero.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
        }}
      />

      {/* Terracotta accent wash top-right */}
      <div
        className="absolute top-0 right-0 w-1/2 h-2/3 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(242,196,173,0.35) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto w-full">
        {/* Eyebrow */}
        <motion.p className="section-label mb-6" {...fadeUp(0.1)}>
          Deluxe + Zen Nail Spa — Staff Playbook
        </motion.p>

        {/* Main headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            className="serif font-semibold leading-none text-espresso"
            style={{ fontSize: 'clamp(4rem, 11vw, 9.5rem)' }}
            {...fadeUp(0.2)}
          >
            Your Chair,{' '}
            <span style={{ color: '#E8714A', fontStyle: 'italic' }}>Held.</span>
          </motion.h1>
        </div>

        {/* Subtext */}
        <motion.p
          className="text-lg md:text-xl font-normal text-taupe max-w-2xl leading-relaxed mb-10"
          {...fadeUp(0.35)}
        >
          John has personally texted 305 loyal regulars who went quiet. When one walks in,{' '}
          <span className="text-espresso font-medium">the experience you deliver is the reason they stay forever.</span>
        </motion.p>

        {/* Stat strip */}
        <motion.div
          className="flex flex-wrap gap-8 pt-8"
          style={{ borderTop: '0.5px solid #E5D8CF' }}
          {...fadeUp(0.45)}
        >
          {[
            { n: '305', label: 'loyal regulars texted' },
            { n: '60–120', label: 'days away — the dead zone' },
            { n: '10', label: 'per salon per day' },
            { n: 'Ver. A', label: 'commission policy active' },
          ].map(({ n, label }) => (
            <div key={label} className="flex flex-col gap-1">
              <span
                className="serif font-semibold text-terracotta"
                style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', lineHeight: 1 }}
              >
                {n}
              </span>
              <span className="text-xs text-taupe font-medium tracking-wide">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll nudge */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={reduced ? {} : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          className="w-6 h-10 rounded-full flex items-start justify-center pt-2"
          style={{ border: '1px solid #E5D8CF' }}
        >
          <div className="w-1 h-2 rounded-full bg-terracotta" />
        </div>
      </motion.div>
    </section>
  )
}
