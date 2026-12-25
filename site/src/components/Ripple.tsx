import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { brandPhysics } from '../lib/motion'
import type { BrandId } from '../lib/brands'

export default function Ripple({ brand, token }: { brand: BrandId; token: number }) {
  const reduced = useReducedMotion()
  const show = brandPhysics[brand].ring && !reduced
  return (
    <AnimatePresence>
      {show && token > 0 && (
        <motion.span
          key={token}
          className="pointer-events-none fixed left-1/2 top-1/2 -z-10 h-[40vmin] w-[40vmin] rounded-full"
          style={{ border: '1px solid var(--accent)' }}
          initial={{ opacity: 0.5, scale: 0.2 }}
          animate={{ opacity: 0, scale: 2.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
    </AnimatePresence>
  )
}
