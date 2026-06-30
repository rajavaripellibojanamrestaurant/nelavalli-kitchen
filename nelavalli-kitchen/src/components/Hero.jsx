import EmberCanvas from './EmberCanvas.jsx'

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden bg-leaf-900">
      <div className="absolute inset-0 opacity-90">
        <EmberCanvas />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-leaf-900/30 via-transparent to-leaf-900 pointer-events-none" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="text-gold-light font-script italic text-xl md:text-2xl tracking-widest mb-3 animate-flicker">
          Authentic Telugu &amp; Multi Cuisine Restaurant
        </p>
        <h1 className="font-display text-5xl md:text-8xl text-cream leading-[0.95]">
          NELAVALLI'S
          <br />
          <span className="text-gold-light">KITCHEN</span>
        </h1>
        <div className="rule w-40 my-7" />
        <p className="font-script text-2xl md:text-3xl text-cream-dim italic">
          "Taste the Tradition, Served Fresh"
        </p>
        <p className="mt-3 text-sm tracking-[0.3em] text-gold uppercase">KPHB Phase-5 · Hyderabad</p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#menu"
            className="px-8 py-3 bg-gold text-leaf-900 font-semibold rounded-full hover:bg-gold-light transition-colors"
          >
            Explore the Menu
          </a>
          <a
            href="#order"
            className="px-8 py-3 border border-cream-dim/40 text-cream rounded-full hover:border-gold-light hover:text-gold-light transition-colors"
          >
            Dine-in / Takeaway
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold text-xs tracking-[0.4em] uppercase animate-floatSlow">
        Scroll
      </div>
    </section>
  )
}
