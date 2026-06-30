import { useMemo, useState } from 'react'
import { MENU } from '../data/menu.js'
import useReveal from '../hooks/useReveal.js'

function Price({ v }) {
  return <span className="font-display text-maroon">₹{v}</span>
}

function MenuSection({ section, isVeg }) {
  return (
    <div className="mb-12 reveal">
      <div className="flex items-center gap-3 mb-5">
        <span className={`w-3 h-3 rounded-sm ${isVeg ? 'bg-[#1a7a3a] veg-dot' : 'bg-maroon nonveg-dot'}`} />
        <h3 className="font-display text-2xl text-leaf-900">{section.title}</h3>
        <div className="flex-1 rule" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3">
        {section.items.map(([name, price, tag]) => (
          <div
            key={name}
            className="flex items-baseline justify-between gap-3 border-b border-dotted border-gold/40 pb-2"
          >
            <span className="text-leaf-900">
              {name}
              {tag && (
                <span className="ml-2 text-[10px] uppercase tracking-wider text-gold font-semibold">{tag}</span>
              )}
            </span>
            <Price v={price} />
          </div>
        ))}
      </div>
    </div>
  )
}

const TABS = [
  ['veg', 'Vegetarian'],
  ['nonveg', 'Non-Vegetarian'],
  ['sweets', 'Desserts & Beverages'],
]

export default function MenuApp() {
  const [tab, setTab] = useState('veg')
  const [query, setQuery] = useState('')
  useReveal()

  const data = MENU[tab]
  const filteredSections = useMemo(() => {
    if (!query.trim()) return data.sections
    const q = query.toLowerCase()
    return data.sections
      .map((s) => ({ ...s, items: s.items.filter(([n]) => n.toLowerCase().includes(q)) }))
      .filter((s) => s.items.length > 0)
  }, [query, data])

  return (
    <section id="menu" className="bg-leaf-900 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 reveal">
          <p className="uppercase tracking-[0.35em] text-xs text-gold mb-4">The Full Spread</p>
          <h2 className="font-display text-4xl md:text-5xl text-cream">Our Menu</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-10 reveal">
          <div className="flex flex-wrap gap-3">
            {TABS.map(([key, label]) => (
              <button
                key={key}
                onClick={() => {
                  setTab(key)
                  setQuery('')
                }}
                className={`chip px-5 py-2 rounded-full text-sm font-medium border ${
                  tab === key
                    ? 'bg-gold text-leaf-900 border-gold'
                    : 'text-cream-dim border-gold/30 hover:border-gold'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a dish…"
            className="bg-transparent border border-gold/30 rounded-full px-5 py-2 text-sm text-cream placeholder-cream-dim/50 focus:outline-none focus:border-gold w-full md:w-64"
          />
        </div>

        <div className="bg-cream rounded-2xl md:rounded-3xl p-6 md:p-12 menu-card">
          {filteredSections.length === 0 ? (
            <p className="text-center text-leaf-800/60 py-10">
              No dishes match "{query}" in {data.label}.
            </p>
          ) : (
            filteredSections.map((s) => <MenuSection key={s.title} section={s} isVeg={tab !== 'nonveg'} />)
          )}
        </div>
        <p className="text-center text-cream-dim/60 text-xs mt-6 italic">
          Spice levels can be customized to your taste — just ask!
        </p>
      </div>
    </section>
  )
}
