import { motion } from 'motion/react'
import { BRANDS, type BrandId } from '../lib/brands'
import { ease } from '../lib/motion'

export default function BrandSwitcher({
  active,
  onSelect,
}: {
  active: BrandId
  onSelect: (id: BrandId) => void
}) {
  return (
    <nav
      aria-label="Brands"
      className="glass fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full p-1 px-1.5 md:px-1"
    >
      {BRANDS.map((b) => {
        const isActive = b.id === active
        return (
          <button
            key={b.id}
            onClick={() => onSelect(b.id)}
            aria-pressed={isActive}
            className="relative rounded-full px-3 py-1.5 text-[10px] md:px-4 md:py-2 md:text-[11px] font-meta transition-colors duration-200"
            style={{ color: isActive ? 'var(--bg)' : 'var(--muted)' }}
          >
            {isActive && (
              <motion.span
                layoutId="pill"
                className="absolute inset-0 rounded-full"
                style={{ background: 'var(--accent)' }}
                transition={{ duration: 0.45, ease: ease.out }}
              />
            )}
            <span className="relative z-10">{b.wordmark}</span>
          </button>
        )
      })}
    </nav>
  )
}
