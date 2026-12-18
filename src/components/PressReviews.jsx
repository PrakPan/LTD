import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, ChevronLeft, ChevronRight } from 'lucide-react'
import { press, reviews } from '../data'
import { Reveal, SectionTitle, Stars } from './shared'

function Press() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % press.length), 5500)
    return () => clearInterval(t)
  }, [])
  const q = press[i]

  return (
    <section className="bg-white py-16 sm:py-24" data-testid="press">
      <div className="container max-w-3xl text-center">
        <Reveal>
          <span className="inline-block rounded-full border border-ink/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em]">
            Featured In
          </span>
        </Reveal>
        <div className="relative mt-10 min-h-[210px] sm:min-h-[170px]" data-testid="press-quote">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-serif text-xl font-medium leading-snug sm:text-2xl lg:text-[1.7rem]">“{q.text}”</p>
              <cite className="mt-5 block text-xs font-bold uppercase not-italic tracking-[0.2em] text-ink/45">{q.source}</cite>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={() => setI((i - 1 + press.length) % press.length)}
            aria-label="Previous quote"
            data-testid="press-prev"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-cream"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setI((i + 1) % press.length)}
            aria-label="Next quote"
            data-testid="press-next"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-cream"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="container py-16 sm:py-24" data-testid="reviews">
      <SectionTitle className="text-center">Loved by Thousands Across India</SectionTitle>
      <Reveal className="mt-10">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2">
          {reviews.map(r => (
            <div key={r.name} data-testid="review-card" className="flex w-72 shrink-0 snap-start flex-col rounded-2xl bg-white p-6">
              <Stars />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/75">{r.text}</p>
              <p className="mt-5 flex items-center gap-1.5 text-sm font-extrabold">
                {r.name}
                <BadgeCheck className="h-4 w-4 text-brand" />
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export default function PressReviews() {
  return (
    <>
      <Press />
      <Reviews />
    </>
  )
}
