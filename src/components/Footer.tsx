import { motion, useReducedMotion } from 'framer-motion'

export default function Footer() {
  const reduced = useReducedMotion()

  return (
    <footer className="py-16 px-6" style={{ background: '#F5EFE7', borderTop: '0.5px solid #E5D8CF' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-ivory"
                style={{ background: '#E8714A' }}
              >
                YCH
              </div>
              <div>
                <p className="font-bold text-sm text-espresso">Your Chair, Held</p>
                <p className="text-xs text-taupe">Staff Playbook — Version A</p>
              </div>
            </div>
            <p className="text-sm text-taupe leading-relaxed">
              A win-back initiative for loyal regulars who went quiet between 60 and 120 days.
              Active at both Deluxe and Zen Nail Spa.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-terracotta mb-4">Policy</p>
            <ul className="space-y-2 text-sm text-taupe">
              <li>Commission: Version A (tech paid on add-on)</li>
              <li>Active: June 18, 2026</li>
              <li>Cadence: 10 clients / salon / day</li>
              <li>Cooldown: 30 days before re-contact</li>
              <li>Service gate: mani, pedi, full set only</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-terracotta mb-4">Questions</p>
            <p className="text-sm text-taupe leading-relaxed mb-3">
              If you see a WIN-BACK booking you're unsure about, or a client mentions the text
              and you're not sure how to respond:
            </p>
            <p className="text-sm font-medium text-espresso">Text John directly.</p>
            <p className="text-xs text-taupe mt-1">He wants to know how these visits go.</p>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-4 pt-8"
          style={{ borderTop: '0.5px solid #E5D8CF' }}
        >
          <div className="flex items-center gap-6">
            <span className="text-xs text-taupe">Deluxe Nail Spa — Cary, NC</span>
            <span className="text-xs text-taupe">Zen Nail Spa — Durham, NC</span>
          </div>
          <span className="text-xs text-taupe">Built for the team, June 2026</span>
        </div>
      </div>
    </footer>
  )
}
