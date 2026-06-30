import { Fragment } from 'react'
import { CONTACT } from '../data/menu.js'
import useReveal from '../hooks/useReveal.js'

const SOCIALS = ['Instagram', 'Facebook', 'Google Reviews', 'Swiggy', 'Zomato']

export function Visit() {
  useReveal()
  return (
    <section id="visit" className="bg-leaf-900 py-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10 reveal">
        <p className="uppercase tracking-[0.35em] text-xs text-gold mb-4">Find Us</p>
        <h2 className="font-display text-4xl md:text-5xl text-cream mb-10">Visit Nelavalli's Kitchen</h2>

        <div className="grid sm:grid-cols-3 gap-8 text-cream-dim mb-12">
          <div>
            <p className="text-gold-light text-xs uppercase tracking-widest mb-2">Address</p>
            <p>{CONTACT.address}</p>
          </div>
          <div>
            <p className="text-gold-light text-xs uppercase tracking-widest mb-2">Phone</p>
            <a href={`tel:${CONTACT.phone}`} className="hover:text-gold-light">
              {CONTACT.phone}
            </a>
          </div>
          <div>
            <p className="text-gold-light text-xs uppercase tracking-widest mb-2">Email</p>
            <a href={`mailto:${CONTACT.email}`} className="hover:text-gold-light break-all">
              {CONTACT.email}
            </a>
          </div>
        </div>

        <div className="leaf-divider w-32 mx-auto mb-10" />

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm tracking-widest uppercase text-gold">
          {SOCIALS.map((s, i) => (
            <Fragment key={s}>
              <span className="hover:text-gold-light cursor-pointer transition-colors">{s}</span>
              {i < SOCIALS.length - 1 && <span className="text-cream-dim/30">•</span>}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-leaf-900 border-t border-gold/20 py-8 px-6 text-center">
      <p className="font-display text-lg text-cream">
        Nelavalli's <span className="text-gold-light">Kitchen</span>
      </p>
      <p className="text-xs text-cream-dim/50 mt-2 tracking-wide">
        © {new Date().getFullYear()} Nelavalli's Kitchen · KPHB Phase-5, Hyderabad
      </p>
    </footer>
  )
}
