import { brands, priceCards } from '../data'
import { Reveal, SectionTitle } from './shared'

export default function BrandsPrice() {
  return (
    <>
      <section className="container py-14 sm:py-20" data-testid="brand-partners">
        <SectionTitle className="text-center">Our Brand Partners</SectionTitle>
        <div className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-6">
          {brands.map((b, i) => (
            <Reveal key={b.slug} delay={i * 0.05}>
              <a
                href="#hottest-picks"
                data-testid={`brand-${b.slug}`}
                className="block h-24 w-40 overflow-hidden rounded-2xl bg-white transition-shadow hover:shadow-lg hover:shadow-ink/5 sm:h-28 sm:w-48"
              >
                <img src={b.image} alt={b.name} loading="lazy" className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105" />
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex justify-center">
          <a
            href="#hottest-picks"
            data-testid="view-all-brands"
            className="rounded-full border-2 border-brand px-8 py-3 text-sm font-extrabold text-brand transition-colors hover:bg-brand hover:text-white"
          >
            View All
          </a>
        </Reveal>
      </section>

      <section className="container py-14 sm:py-20" data-testid="shop-by-price">
        <SectionTitle className="text-center">Shop by Price</SectionTitle>
        <Reveal className="mt-10">
          <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2">
            {priceCards.map(c => (
              <a
                key={c.id}
                href="#hottest-picks"
                data-testid={`price-card-${c.id}`}
                className="w-64 shrink-0 snap-start overflow-hidden rounded-2xl sm:w-80"
              >
                <img src={c.image} alt={c.alt} loading="lazy" className="aspect-[1800/1120] w-full object-cover transition-transform duration-500 hover:scale-105" />
              </a>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  )
}
