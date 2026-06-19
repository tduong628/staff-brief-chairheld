import { motion, useReducedMotion } from 'framer-motion'

const cards = [
  {
    id: 'chair',
    size: 'large',
    icon: '⟳',
    title: 'Their favorite chair, held',
    body: 'Book them with their preferred tech whenever possible. If unavailable, let them choose. Make it feel like a reservation, not a walk-in.',
    accent: '#E8714A',
    bg: '#F5EFE7',
    col: 'md:col-span-7',
  },
  {
    id: 'addon',
    size: 'medium',
    icon: '+',
    title: 'One free welcome-back add-on',
    body: 'Offered at the chair, not at checkout. The gift happens during the service.',
    accent: '#2D1F18',
    bg: '#2D1F18',
    col: 'md:col-span-5',
    dark: true,
  },
  {
    id: 'guarantee',
    size: 'medium',
    icon: '✓',
    title: '7-day Looks-Right guarantee',
    body: 'If anything chips or lifts within 7 days, we fix it at no charge. No questions.',
    accent: '#E8714A',
    bg: '#F2C4AD',
    col: 'md:col-span-4',
  },
  {
    id: 'rebook',
    size: 'medium',
    icon: '→',
    title: 'Priority rebook',
    body: 'Before they leave, lock in their next appointment. They skip the regular booking queue.',
    accent: '#9B7D70',
    bg: '#F5EFE7',
    col: 'md:col-span-4',
  },
  {
    id: 'towel',
    size: 'medium',
    icon: '~',
    title: 'Hot towel, complimentary',
    body: 'First 10 win-backs per salon per week get a complimentary hot towel. Track in the log.',
    accent: '#E8714A',
    bg: '#FAF7F2',
    col: 'md:col-span-4',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function TheOffer() {
  const reduced = useReducedMotion()

  return (
    <section id="the-offer" className="py-24 px-6" style={{ background: '#FAF7F2' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <motion.p
              className="section-label mb-3"
              initial={reduced ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              The Offer
            </motion.p>
            <motion.h2
              className="serif font-semibold text-espresso"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
            >
              Five things that make
              <br />
              them feel remembered.
            </motion.h2>
          </div>
          <motion.p
            className="text-taupe text-sm max-w-xs leading-relaxed"
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            These are not upsells. They are the experience we promised when John sent that text.
            Delivering all five takes about 4 minutes of intentional attention.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-3"
          variants={reduced ? undefined : container}
          initial={reduced ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {cards.map((card) => (
            <motion.div
              key={card.id}
              className={`${card.col} rounded-2xl p-6 flex flex-col justify-between min-h-[200px]`}
              style={{ background: card.bg }}
              variants={reduced ? undefined : item}
              whileHover={reduced ? undefined : { y: -4, transition: { duration: 0.2 } }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold mb-6"
                style={{
                  background: card.dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
                  color: card.dark ? '#F2C4AD' : card.accent,
                }}
              >
                {card.icon}
              </div>

              <div>
                <h3
                  className="font-bold text-base mb-2 leading-snug"
                  style={{ color: card.dark ? '#FAF7F2' : '#2D1F18' }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: card.dark ? '#9B7D70' : '#9B7D70' }}
                >
                  {card.body}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Total value strip */}
        <motion.div
          className="mt-4 rounded-2xl px-6 py-5 flex flex-wrap items-center justify-between gap-4"
          style={{ background: '#F2C4AD' }}
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-espresso mb-1">
              Stacked value delivered
            </p>
            <p className="text-sm text-taupe">
              Chair hold + add-on + guarantee + rebook + hot towel
            </p>
          </div>
          <div className="text-right">
            <p
              className="serif font-semibold text-espresso"
              style={{ fontSize: '2.5rem', lineHeight: 1 }}
            >
              ~$84
            </p>
            <p className="text-xs text-taupe mt-1">at full retail value</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
