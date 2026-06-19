import { motion, useReducedMotion } from 'framer-motion'

const steps = [
  {
    n: '01',
    title: 'Spot the WIN-BACK tag',
    body: 'In Zota, the booking shows a "WIN-BACK" note in the appointment. If you see it, this brief applies.',
    note: 'Check Zota before the client arrives',
  },
  {
    n: '02',
    title: 'Greet them like family',
    body: 'Use their name. Say you\'re glad they\'re back. Do not mention John\'s text. Do not mention an offer. Just be genuinely warm.',
    note: 'Tone over script',
  },
  {
    n: '03',
    title: 'Confirm service, then offer the add-on',
    body: 'Once seated: "We have a little welcome-back treat for you today. Can I add [eyebrow shaping / short massage / etc.] to your service?" Pick what fits their service type.',
    note: 'Say it casually, mid-setup',
    highlight: true,
  },
  {
    n: '04',
    title: 'Deliver without making it transactional',
    body: 'Do the add-on as part of the experience, not as a standalone event. The client should feel treated, not processed.',
    note: 'No ceremony needed',
  },
  {
    n: '05',
    title: 'Log the add-on in Zota',
    body: 'Add the add-on to the appointment ticket so it\'s tracked. The system knows which visits triggered Version A commission.',
    note: 'Takes 15 seconds',
  },
  {
    n: '06',
    title: 'Lock in the next appointment before checkout',
    body: '"Before you go, can I get you set up for your next visit?" Priority booking means they pick their slot before the queue opens.',
    note: 'Close the loop at checkout',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function HowToDeliver() {
  const reduced = useReducedMotion()

  return (
    <section id="delivery" className="py-24 px-6" style={{ background: '#F5EFE7' }}>
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="section-label mb-3"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          How to Deliver
        </motion.p>
        <motion.h2
          className="serif font-semibold text-espresso mb-12"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          Six steps.
          <br />
          <span style={{ color: '#E8714A', fontStyle: 'italic' }}>About 4 minutes of care.</span>
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 gap-4"
          variants={reduced ? undefined : container}
          initial={reduced ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {steps.map((step) => (
            <motion.div
              key={step.n}
              className="rounded-2xl p-6"
              style={{
                background: step.highlight ? '#2D1F18' : '#FAF7F2',
                border: step.highlight ? 'none' : '0.5px solid #E5D8CF',
              }}
              variants={reduced ? undefined : item}
            >
              <div className="flex items-start gap-4">
                <span
                  className="serif font-semibold flex-shrink-0"
                  style={{
                    fontSize: '2rem',
                    lineHeight: 1,
                    color: step.highlight ? '#F2C4AD' : '#E8714A',
                    opacity: 0.7,
                  }}
                >
                  {step.n}
                </span>
                <div>
                  <h3
                    className="font-bold text-base mb-2 leading-snug"
                    style={{ color: step.highlight ? '#FAF7F2' : '#2D1F18' }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-3"
                    style={{ color: step.highlight ? '#9B7D70' : '#9B7D70' }}
                  >
                    {step.body}
                  </p>
                  <span
                    className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{
                      background: step.highlight ? 'rgba(255,255,255,0.08)' : '#F0E8DF',
                      color: step.highlight ? '#F2C4AD' : '#9B7D70',
                    }}
                  >
                    {step.note}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
