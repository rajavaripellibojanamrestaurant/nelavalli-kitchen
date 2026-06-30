import useReveal from '../hooks/useReveal.js'

const POINTS = [
  ['Andhra & Telangana', 'Slow-cooked curries, fiery natukodi, biryani made the traditional dum way.'],
  ['Multi-Cuisine', 'Indo-Chinese, Tandoor, Sea Food and Continental, crafted with the same care.'],
  ['Fresh, Daily', 'Spice levels customized to your taste. Ingredients sourced and prepared every day.'],
]

export default function About() {
  useReveal()
  return (
    <section id="about" className="bg-cream py-24 px-6">
      <div className="max-w-5xl mx-auto text-center reveal">
        <p className="uppercase tracking-[0.35em] text-xs text-maroon mb-4">Our Story</p>
        <h2 className="font-display text-4xl md:text-5xl mb-6 text-leaf-900">
          A Banana Leaf, A Family Recipe
        </h2>
        <p className="font-script text-xl md:text-2xl text-leaf-700 leading-relaxed max-w-3xl mx-auto">
          Nelavalli's Kitchen brings the slow-cooked, hand-pounded flavors of Andhra and Telangana
          to your table — alongside Chinese, Tandoor and Continental favorites — all made fresh, daily, with no shortcuts.
        </p>
        <div className="leaf-divider w-32 mx-auto mt-10" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mt-14">
          {POINTS.map(([t, d]) => (
            <div key={t} className="reveal">
              <h3 className="font-display text-xl text-maroon mb-2">{t}</h3>
              <p className="text-sm text-leaf-800/80 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
