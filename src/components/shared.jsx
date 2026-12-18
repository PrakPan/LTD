import { motion } from 'framer-motion'
import { Heart, Star } from 'lucide-react'

export const Reveal = ({ children, delay = 0, className = '', y = 28 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
)

export const SectionTitle = ({ children, className = '' }) => (
  <div className={`overflow-hidden ${className}`}>
    <motion.h2
      initial={{ y: '110%' }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
    >
      {children}
    </motion.h2>
  </div>
)

export const Stars = ({ className = 'h-3.5 w-3.5' }) => (
  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`${className} fill-brand text-brand`} />
    ))}
  </div>
)

export const Logo = ({ light = false }) => (
  <a href="#" data-testid="logo" className="flex items-center gap-1">
    <span className={`text-[22px] font-extrabold tracking-tight ${light ? 'text-cream' : 'text-ink'}`}>
      love<span className="text-brand">d</span>
    </span>
    <Heart className="-mt-2.5 h-3 w-3 fill-brand text-brand" />
  </a>
)
