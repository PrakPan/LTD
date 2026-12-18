import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { heroSlides } from '../data'

export default function HeroSlideshow() {
  const [i, setI] = useState(0)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 70])
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14])

  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % heroSlides.length), 6000)
    return () => clearInterval(t)
  }, [])

  const s = heroSlides[i]

  return (
    <section ref={ref} className="relative overflow-hidden" data-testid="hero-slideshow">
      <div className="relative h-[120vw] max-h-[560px] sm:h-[46vw] sm:max-h-[680px]">
        <AnimatePresence>
          <motion.div
            key={s.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <a href="#hottest-picks" data-testid={`hero-slide-${s.id}`} className="block h-full w-full">
              <motion.picture style={{ y, scale }} className="block h-full w-full">
                <source media="(max-width: 999px)" srcSet={s.mobile} />
                <img src={s.desktop} alt={s.alt} className="h-full w-full object-cover" />
              </motion.picture>
            </a>
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {heroSlides.map((sl, idx) => (
            <button key={sl.id} onClick={() => setI(idx)} aria-label={`Show slide ${idx + 1}`} data-testid={`hero-indicator-${idx}`} className="group p-2">
              <span
                className={`block h-[3px] w-10 rounded-full transition-colors duration-300 ${
                  idx === i ? 'bg-white' : 'bg-white/40 group-hover:bg-white/70'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
