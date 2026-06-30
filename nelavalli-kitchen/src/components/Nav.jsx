import { useState } from 'react'

const LINKS = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Menu', '#menu'],
  ['Visit', '#visit'],
  ['Order', '#order'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-leaf-900/85 border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 text-cream">
          <span className="font-display text-xl tracking-wide">
            Nelavalli's <span className="text-gold-light">Kitchen</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide text-cream-dim font-medium">
          {LINKS.map(([t, h]) => (
            <a key={t} href={h} className="hover:text-gold-light transition-colors">
              {t}
            </a>
          ))}
        </nav>

        <a
          href="tel:9951515778"
          className="hidden md:inline-block border border-gold text-gold-light px-4 py-1.5 text-sm rounded-full hover:bg-gold hover:text-leaf-900 transition-colors"
        >
          Call to Order
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gold-light text-2xl"
          aria-label="Toggle menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-leaf-900 border-t border-gold/20 px-6 py-4 flex flex-col gap-4 text-cream-dim">
          {LINKS.map(([t, h]) => (
            <a key={t} href={h} onClick={() => setOpen(false)}>
              {t}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
