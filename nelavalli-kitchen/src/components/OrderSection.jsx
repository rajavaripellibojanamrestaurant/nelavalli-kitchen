import { useState } from 'react'
import { CONTACT } from '../data/menu.js'
import useReveal from '../hooks/useReveal.js'

export default function OrderSection() {
  const [mode, setMode] = useState('dine')
  useReveal()

  return (
    <section id="order" className="bg-cream py-24 px-6">
      <div className="max-w-5xl mx-auto text-center reveal">
        <p className="uppercase tracking-[0.35em] text-xs text-maroon mb-4">How Would You Like It</p>
        <h2 className="font-display text-4xl md:text-5xl mb-10 text-leaf-900">Dine-In or Takeaway</h2>

        <div className="inline-flex bg-leaf-900 rounded-full p-1 mb-12">
          {[
            ['dine', 'Dine-In'],
            ['takeaway', 'Takeaway'],
          ].map(([k, l]) => (
            <button
              key={k}
              onClick={() => setMode(k)}
              className={`px-7 py-2.5 rounded-full text-sm font-medium transition-colors ${
                mode === k ? 'bg-gold text-leaf-900' : 'text-cream-dim'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {mode === 'dine' ? (
          <div className="grid sm:grid-cols-3 gap-8 reveal in">
            <div>
              <h3 className="font-display text-xl text-maroon mb-2">Walk In</h3>
              <p className="text-sm text-leaf-800/80">
                Tables available for families and groups. No reservation required for small parties.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl text-maroon mb-2">Call Ahead</h3>
              <p className="text-sm text-leaf-800/80">
                For larger groups, call us at {CONTACT.phone} to reserve your table.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl text-maroon mb-2">Full Service</h3>
              <p className="text-sm text-leaf-800/80">
                Soups to desserts — the complete menu, served fresh at your table.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-3 gap-8 reveal in">
            <div>
              <h3 className="font-display text-xl text-maroon mb-2">Call to Order</h3>
              <p className="text-sm text-leaf-800/80">
                Ring us at {CONTACT.phone} and we'll have your order packed fresh.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl text-maroon mb-2">Swiggy / Zomato</h3>
              <p className="text-sm text-leaf-800/80">
                Order online for doorstep delivery across KPHB and nearby areas.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl text-maroon mb-2">Pickup</h3>
              <p className="text-sm text-leaf-800/80">
                Place your order ahead and collect it at our KPHB Phase-5 counter.
              </p>
            </div>
          </div>
        )}

        <a
          href={`tel:${CONTACT.phone}`}
          className="inline-block mt-12 px-9 py-3 bg-maroon text-cream rounded-full font-semibold hover:bg-leaf-900 transition-colors"
        >
          Call {CONTACT.phone}
        </a>
      </div>
    </section>
  )
}
