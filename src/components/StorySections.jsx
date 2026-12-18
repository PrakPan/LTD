import { discreetImg, storyBanner } from '../data'
import { Reveal } from './shared'

export default function StorySections() {
  return (
    <>
      <section id="our-story" className="py-8 sm:py-12" data-testid="our-story">
        <Reveal>
          <picture>
            <source media="(max-width: 999px)" srcSet={storyBanner.mobile} />
            <img src={storyBanner.desktop} alt="Loved — our story" className="h-[120vw] max-h-[620px] w-full object-cover sm:h-[42vw] sm:max-h-[560px]" />
          </picture>
        </Reveal>
      </section>

      <section className="bg-brand text-cream" data-testid="discreet-delivery">
        <div className="container grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <Reveal>
            <img src={discreetImg} alt="Discreet delivery" loading="lazy" className="w-full rounded-3xl object-cover" />
          </Reveal>
          <Reveal delay={0.1} className="lg:pl-10">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">Delivered Discreetly. Always.</h2>
            <p className="mt-4 max-w-sm text-lg text-cream/85">No branding. No product names. No hints.</p>
            <a
              href="#footer"
              data-testid="know-more-discreet"
              className="mt-8 inline-block rounded-full bg-cream px-8 py-3.5 text-sm font-extrabold text-brand transition-transform hover:scale-[1.04]"
            >
              KNOW MORE
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
