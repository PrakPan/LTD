import { categories } from '../data'
import { Reveal } from './shared'

export default function CategoryTiles() {
  return (
    <section className="container py-14 sm:py-20" data-testid="category-tiles">
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {categories.map((c, idx) => (
          <Reveal key={c.slug} delay={idx * 0.08}>
            <a
              href="#hottest-picks"
              data-testid={`category-tile-${c.slug}`}
              className="group relative block aspect-[333/358] overflow-hidden rounded-3xl bg-white"
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-4 flex justify-center">
                <span className="rounded-full bg-white/90 px-5 py-2 text-sm font-extrabold tracking-wide backdrop-blur transition-transform duration-300 group-hover:scale-105">
                  {c.name}
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
