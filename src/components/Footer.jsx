import { Heart } from 'lucide-react'
import { categories } from '../data'
import { Logo } from './shared'

const support = ['Track your order', 'About Us', 'Contact Us', "FAQ's"]
const socials = [
  {
    name: 'Facebook',
    Path: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    name: 'Instagram',
    Path: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
  {
    name: 'Twitter',
    Path: (
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    ),
  },
  {
    name: 'LinkedIn',
    Path: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
]

const Col = ({ title, items }) => (
  <div>
    <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-cream/50">{title}</h3>
    <ul className="mt-5 space-y-3">
      {items.map(i => (
        <li key={i}>
          <a href="#" className="text-sm font-semibold text-cream/80 transition-colors hover:text-cream" data-testid={`footer-link-${i.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
            {i}
          </a>
        </li>
      ))}
    </ul>
  </div>
)

export default function Footer() {
  return (
    <footer id="footer" className="bg-ink text-cream" data-testid="footer">
      <div className="container grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
            Loved offers a range of intimate products ensuring quality material and discreet packaging.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ Path, name }) => (
              <a
                key={name}
                href="#"
                aria-label={name}
                data-testid={`social-${name.toLowerCase()}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 transition-colors hover:border-brand hover:bg-brand"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {Path}
                </svg>
              </a>
            ))}
          </div>
        </div>
        <Col title="Shop" items={categories.map(c => c.name)} />
        <Col title="Support" items={support} />
        <Col title="Legal" items={['Terms & Conditions', 'Privacy Policy']} />
      </div>
      <div className="border-t border-cream/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p data-testid="footer-copyright">© {new Date().getFullYear()} Loved. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            100% discreet packaging, always
            <Heart className="h-3 w-3 fill-brand text-brand" />
          </p>
        </div>
      </div>
    </footer>
  )
}
