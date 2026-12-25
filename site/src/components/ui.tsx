import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { ease } from '../lib/motion'

/** Label + display title used at the top of every section. */
export function SectionHead({
  label,
  title,
  className = '',
}: {
  label: string
  title: string
  className?: string
}) {
  return (
    <div className={className}>
      <div className="flex items-center gap-4">
        <span className="h-px w-10" style={{ background: 'var(--accent)' }} />
        <p className="font-meta">
          {label}
        </p>
      </div>
      <h2 className="font-display mt-6 text-[clamp(1.7rem,4.5vw,3rem)] leading-[1.02]">
        {title}
      </h2>
    </div>
  )
}

/** Fade/slide-up on scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: ease.out }}
    >
      {children}
    </motion.div>
  )
}

/** Service / product card. */
export function ServiceCard({
  title,
  items,
}: {
  title: string
  items: string[]
}) {
  return (
    <div
      className="group flex h-full flex-col rounded-sm border hairline p-7 transition-colors duration-300 hover:border-[var(--accent)]"
      style={{ background: 'var(--surface)' }}
    >
      <h3 className="font-display text-lg leading-snug">{title}</h3>
      <ul className="mt-5 space-y-2.5">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-[13.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            <span
              aria-hidden
              className="mt-[0.5em] h-1 w-1 shrink-0"
              style={{ background: 'var(--accent)' }}
            />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Accent pill button that navigates via href. */
export function PillLink({
  href,
  children,
  ghost = false,
}: {
  href: string
  children: ReactNode
  ghost?: boolean
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[12px] font-medium uppercase tracking-[0.14em] transition-transform duration-200 hover:-translate-y-0.5 ${
        ghost ? 'border hairline' : ''
      }`}
      style={
        ghost
          ? { color: 'var(--text)' }
          : { background: 'var(--accent)', color: '#0a0a0c' }
      }
    >
      {children}
      <span aria-hidden>→</span>
    </a>
  )
}

/** Simple dash-prefixed bullet list. */
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it) => (
        <li
          key={it}
          className="flex gap-3 text-[14px] leading-relaxed"
          style={{ color: 'var(--muted)' }}
        >
          <span aria-hidden style={{ color: 'var(--accent)' }}>
            —
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

/** Full-width inquiry call-to-action band. */
export function CtaBand({
  label,
  email,
  instagram,
  brand,
}: {
  label: string
  email: string
  instagram?: string
  brand?: string
}) {
  return (
    <section className="mt-28 border-t hairline">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <p className="font-meta" style={{ color: 'var(--accent)' }}>
          {label}
        </p>
        <a
          href={`mailto:${email}`}
          className="font-display mt-4 block text-[clamp(1.5rem,4vw,2.8rem)] leading-tight transition-opacity duration-200 hover:opacity-70"
        >
          {email}
        </a>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <PillLink href={`mailto:${email}?subject=Inquiry`}>Inquire now</PillLink>
          {instagram && <PillLink href={instagram} ghost>Instagram ↗</PillLink>}
        </div>
        {brand && (
          <p className="font-meta mt-10" style={{ color: 'var(--muted)' }}>
            I Will Management — {brand}
          </p>
        )}
      </div>
    </section>
  )
}

/** Large goal item with a big index number. */
export function GoalItem({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-5 border-t hairline py-5 last:border-b">
      <p className="max-w-[52ch] text-[15px] leading-relaxed">{children}</p>
    </div>
  )
}

/** Two-column layout: sticky label left, content right. */
export function SplitSection({
  label,
  children,
  className = '',
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`mt-24 md:mt-32 ${className}`}>
      <div className="grid gap-8 md:grid-cols-[200px_1fr]">
        <div>
          <div className="md:sticky md:top-28 flex items-center gap-4">
            <span className="h-px w-8" style={{ background: 'var(--accent)' }} />
            <p className="font-meta">{label}</p>
          </div>
        </div>
        <div>{children}</div>
      </div>
    </section>
  )
}
