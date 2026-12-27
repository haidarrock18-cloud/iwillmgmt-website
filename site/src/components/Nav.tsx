import { motion } from 'motion/react'
import { useRoute } from '../lib/router'

const LINKS = [
  { href: '#/', path: '', label: 'Home' },
  { href: '#/graffitiart', path: 'graffitiart', label: 'Graffiti Art' },
  { href: '#/gloweventslb', path: 'gloweventslb', label: 'Glow Events' },
  { href: '#/iwillhandpan', path: 'iwillhandpan', label: 'Handpan' },
  { href: '#/about', path: 'about', label: 'About' },
]

export default function Nav() {
  const route = useRoute()

  return (
    <header className="nav-surface sticky top-0 z-50 w-full border-b hairline">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="#/" className="flex shrink-0 items-center gap-3">
          <img
            src="/assets/logos/iwillmgmt-160.jpg"
            alt="I Will Management"
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="font-display hidden text-[13px] sm:block uppercase tracking-wider">
            I WILL MANAGEMENT
          </span>
        </a>

        <motion.nav
          layoutScroll
          className="scrollbar-none relative flex items-center gap-1 overflow-x-auto pb-1 md:pb-0"
        >
          {LINKS.map((l) => {
            const active = route.path === l.path
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                  active
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-glass-pill"
                    aria-hidden
                    className="nav-pill pointer-events-none absolute inset-0 rounded-full"
                    transition={{ type: 'spring', stiffness: 320, damping: 30, mass: 0.7 }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </a>
            )
          })}
          <a
            href="#/inquire"
            className={`ml-2 whitespace-nowrap rounded-full border px-5 py-2 text-[11px] uppercase tracking-[0.14em] transition-all duration-300 ${
              route.path === 'inquire'
                ? 'bg-[var(--accent)] text-[var(--bg)] border-[var(--accent)]'
                : 'border-[var(--line)] text-[var(--accent)] hover:border-[var(--accent)]'
            }`}
          >
            Inquire
          </a>
        </motion.nav>
      </div>
    </header>
  )
}
