import { motion, useReducedMotion } from 'framer-motion'

const yes = [
  { service: 'Manicure', detail: 'Classic, gel, dip, acrylic' },
  { service: 'Pedicure', detail: 'Classic, spa, gel pedi' },
  { service: 'Mani-Pedi combo', detail: 'Any combination' },
  { service: 'Full set', detail: 'Acrylics, gel extensions, sculpt' },
]

const no = [
  { service: 'Eyebrow wax', detail: 'Small-ticket — add-on would cost more than the service' },
  { service: 'Polish change', detail: 'Low ticket — same margin issue' },
]

export default function ServicesGate() {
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
    <section id="the-rules" className="py-24 px-6" style={{ background: '#F5EFE7' }}>
      <div className="max-w-6xl mx-auto">
        <motion.p className="section-label mb-3" {...fadeUp(0)}>
          The Rules
        </motion.p>
        <motion.h2
          className="serif font-semibold text-espresso mb-4"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}
          {...fadeUp(0.05)}
        >
          Not every service
          <br />
          <span style={{ color: '#E8714A', fontStyle: 'italic' }}>qualifies for the add-on.</span>
        </motion.h2>
        <motion.p
          className="text-taupe text-lg max-w-xl leading-relaxed mb-12"
          {...fadeUp(0.1)}
        >
          The free welcome-back add-on is tied to services where the economics work.
          On a brow wax or polish change, the add-on commission would cost the salon more than the client paid.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Yes column */}
          <motion.div {...fadeUp(0.15)}>
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: '1px solid #E5D8CF' }}
            >
              <div
                className="px-5 py-4 flex items-center gap-3"
                style={{ background: '#E8714A' }}
              >
                <div className="w-6 h-6 rounded-full bg-ivory flex items-center justify-center">
                  <span className="text-terracotta font-bold text-sm">✓</span>
                </div>
                <span className="text-ivory font-bold text-sm tracking-wide">Add-on applies</span>
              </div>
              <div className="divide-y divide-warmBorder" style={{ background: '#FAF7F2' }}>
                {yes.map(({ service, detail }) => (
                  <div key={service} className="px-5 py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-espresso text-sm">{service}</p>
                      <p className="text-xs text-taupe mt-0.5">{detail}</p>
                    </div>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5"
                      style={{ background: '#F2C4AD', color: '#E8714A' }}
                    >
                      YES
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* No column */}
          <motion.div {...fadeUp(0.2)}>
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: '1px solid #E5D8CF' }}
            >
              <div
                className="px-5 py-4 flex items-center gap-3"
                style={{ background: '#2D1F18' }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.1)' }}
                >
                  <span className="text-taupe font-bold text-sm">✗</span>
                </div>
                <span className="text-ivory font-bold text-sm tracking-wide">Add-on does not apply</span>
              </div>
              <div className="divide-y divide-warmBorder" style={{ background: '#FAF7F2' }}>
                {no.map(({ service, detail }) => (
                  <div key={service} className="px-5 py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-espresso text-sm">{service}</p>
                      <p className="text-xs text-taupe mt-0.5 max-w-xs">{detail}</p>
                    </div>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5"
                      style={{ background: '#F0E8DF', color: '#9B7D70' }}
                    >
                      NO
                    </span>
                  </div>
                ))}
              </div>

              {/* Explainer */}
              <div
                className="px-5 py-4"
                style={{ background: '#F5EFE7', borderTop: '0.5px solid #E5D8CF' }}
              >
                <p className="text-xs text-taupe leading-relaxed">
                  For these visits: deliver the warm welcome, the 7-day guarantee, and the priority
                  rebook. The physical add-on gift is simply not included.
                </p>
              </div>
            </div>

            {/* Callout box */}
            <motion.div
              className="mt-4 rounded-2xl p-5"
              style={{ background: '#F2C4AD' }}
              {...fadeUp(0.25)}
            >
              <p className="text-xs font-bold text-espresso tracking-widest uppercase mb-2">
                If they ask about a discount
              </p>
              <p className="text-sm text-espresso leading-relaxed">
                There is no discount. The gift is the add-on, delivered at the chair.
                If a client mentions "John texted about something," just say:{' '}
                <span className="font-semibold italic">
                  "We're just glad to have you back. Let us take care of you today."
                </span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
