import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const bands = [
  { label: 'Same week', range: '0–7d', color: '#E5D8CF', note: 'Rebook reminder' },
  { label: 'Rebooking window', range: '7–21d', color: '#F2C4AD', note: 'Standard follow-up' },
  { label: 'Soft outreach', range: '21–60d', color: '#E8714A', opacity: 0.4, note: 'Chair fill engine' },
  { label: 'Dead zone', range: '60–120d', color: '#E8714A', note: 'YOUR CHAIR, HELD', highlight: true },
  { label: 'Re-Engage SMS', range: '120d+', color: '#2D1F18', opacity: 0.5, note: 'Campaign system' },
]

export default function TheGap() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduced = useReducedMotion()

  return (
    <section
      id="the-offer"
      className="py-24 px-6"
      style={{ background: '#F5EFE7' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="section-label mb-4"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Why This Matters
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          <motion.h2
            className="serif font-semibold text-espresso"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1.1 }}
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            They didn't leave.
            <br />
            <span style={{ color: '#E8714A', fontStyle: 'italic' }}>They just got quiet.</span>
          </motion.h2>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            viewport={{ once: true }}
          >
            <p className="text-taupe text-lg leading-relaxed mb-6">
              Between 60 and 120 days, loyal regulars fall into a gap where no system touches them.
              Not the rebooking reminder. Not the campaign. Not the chair-fill engine.
            </p>
            <p className="text-espresso font-medium leading-relaxed">
              John closed that gap personally. Now it's your chair on the line.
            </p>
          </motion.div>
        </div>

        {/* Timeline visualization */}
        <div ref={ref} className="space-y-2">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-medium text-taupe">Client timeline since last visit</span>
          </div>

          {bands.map((band, i) => (
            <motion.div
              key={band.label}
              className="flex items-center gap-4"
              initial={reduced ? false : { opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-24 text-right flex-shrink-0">
                <span
                  className="text-xs font-medium"
                  style={{ color: band.highlight ? '#E8714A' : '#9B7D70' }}
                >
                  {band.range}
                </span>
              </div>

              <motion.div
                className="h-10 rounded-lg flex items-center px-4 relative overflow-hidden"
                style={{
                  background: band.color,
                  opacity: band.opacity ?? 1,
                  flex: band.highlight ? 2.5 : 1,
                  minWidth: 80,
                  border: band.highlight ? '1.5px solid #E8714A' : '0.5px solid transparent',
                  originX: 0,
                }}
                initial={reduced ? false : { scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              />

              <div className="flex items-center gap-2">
                {band.highlight && (
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded"
                    style={{ background: '#E8714A', color: '#FAF7F2' }}
                  >
                    YOU
                  </span>
                )}
                <span
                  className="text-xs font-medium"
                  style={{ color: band.highlight ? '#2D1F18' : '#9B7D70' }}
                >
                  {band.note}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pull stat */}
        <motion.div
          className="mt-12 p-8 rounded-2xl"
          style={{ background: '#2D1F18', color: '#FAF7F2' }}
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: '173', salon: 'Deluxe', sub: 'in the dead zone' },
              { n: '132', salon: 'Zen', sub: 'in the dead zone' },
              { n: '$0', salon: 'Empty chair', sub: 'costs the same as a busy one' },
            ].map(({ n, salon, sub }) => (
              <div key={salon}>
                <p
                  className="serif font-semibold mb-1"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F2C4AD', lineHeight: 1 }}
                >
                  {n}
                </p>
                <p className="text-sm font-medium text-ivory mb-0.5">{salon}</p>
                <p className="text-xs text-taupe">{sub}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
