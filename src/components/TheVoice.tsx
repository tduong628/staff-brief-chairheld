import { motion, useReducedMotion } from 'framer-motion'

const pairs = [
  {
    dont: '"John gave you a deal when you booked."',
    do: '"We\'re just glad to have you back."',
    why: 'Never frames this as a promotion. It\'s a welcome.',
  },
  {
    dont: '"Your free add-on is included today."',
    do: '"Can I add a little something for you while you\'re here?"',
    why: 'Offer it like a gift, not a coupon being redeemed.',
  },
  {
    dont: '"This is only for today."',
    do: '"Let us take care of you."',
    why: 'No urgency language. They\'re already here.',
  },
  {
    dont: '"Did you get a text from the salon?"',
    do: 'Say nothing about the text. Just deliver the experience.',
    why: 'John\'s text was personal. Referencing it makes it feel automated.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function TheVoice() {
  const reduced = useReducedMotion()

  return (
    <section className="py-24 px-6" style={{ background: '#FAF7F2' }}>
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="section-label mb-3"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          The Voice
        </motion.p>
        <motion.h2
          className="serif font-semibold text-espresso mb-4"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          What you say
          <br />
          <span style={{ color: '#E8714A', fontStyle: 'italic' }}>shapes how they remember us.</span>
        </motion.h2>
        <motion.p
          className="text-taupe text-lg max-w-xl leading-relaxed mb-12"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
        >
          The win-back offer only works if it feels genuine. The words below are the difference
          between a client who returns once and a client who never leaves again.
        </motion.p>

        <motion.div
          className="space-y-4"
          variants={reduced ? undefined : container}
          initial={reduced ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {pairs.map(({ dont, do: doText, why }, i) => (
            <motion.div
              key={i}
              className="grid md:grid-cols-2 gap-3 items-stretch"
              variants={reduced ? undefined : item}
            >
              {/* Don't */}
              <div
                className="rounded-2xl p-5 flex items-start gap-3"
                style={{ background: '#F5EFE7', border: '0.5px solid #E5D8CF' }}
              >
                <span
                  className="text-xs font-bold tracking-widest uppercase px-2 py-1 rounded-md flex-shrink-0 mt-0.5"
                  style={{ background: '#F0E8DF', color: '#9B7D70' }}
                >
                  Don't
                </span>
                <p
                  className="serif text-base leading-snug"
                  style={{ color: '#9B7D70', fontStyle: 'italic' }}
                >
                  {dont}
                </p>
              </div>

              {/* Do */}
              <div
                className="rounded-2xl p-5 flex items-start gap-3"
                style={{ background: '#F2C4AD' }}
              >
                <span
                  className="text-xs font-bold tracking-widest uppercase px-2 py-1 rounded-md flex-shrink-0 mt-0.5"
                  style={{ background: '#E8714A', color: '#FAF7F2' }}
                >
                  Do
                </span>
                <div>
                  <p
                    className="serif text-base leading-snug text-espresso font-medium mb-2"
                    style={{ fontStyle: 'italic' }}
                  >
                    {doText}
                  </p>
                  <p className="text-xs text-taupe leading-relaxed">{why}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* John's actual text sample */}
        <motion.div
          className="mt-12 rounded-2xl p-8"
          style={{ background: '#2D1F18' }}
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <p
            className="text-xs font-bold tracking-widest uppercase mb-6"
            style={{ color: '#F2C4AD' }}
          >
            What John sent them
          </p>
          <div
            className="rounded-xl p-5 max-w-sm"
            style={{ background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.08)' }}
          >
            <p className="text-sm leading-relaxed text-ivory mb-3">
              Hey Emily! John here from Deluxe. It's been a couple months and I was just thinking
              we're overdue to get you back in our chair. Genuinely missed seeing you. Want to come
              let us pamper you this week? Just reply with a day that works and I'll make sure you're
              taken care of.
            </p>
            <p className="text-xs text-taupe">Sent personally, John's voice</p>
          </div>
          <p className="mt-6 text-sm leading-relaxed" style={{ color: '#9B7D70' }}>
            When she walks in, the expectation is exactly as warm as that text. That's the bar you're matching.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
