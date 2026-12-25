import { motion, useReducedMotion } from 'motion/react'
import type { BrandId } from '../lib/brands'
import { brandPhysics } from '../lib/motion'

export default function AmbientGlow({ brand }: { brand: BrandId }) {
  const reduced = useReducedMotion()
  const breath = reduced ? 0 : brandPhysics[brand].glowBreath

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <motion.div
        key={brand}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduced ? 0 : 1.2, ease: 'linear' }}
        className="drift-a absolute inset-[-20%]"
        style={{
          background: `radial-gradient(var(--glow-spread) at var(--glow-pos), var(--glow-a), transparent),
                       radial-gradient(var(--glow-spread) at calc(100% - var(--glow-pos)), var(--glow-b), transparent)`,
        }}
      />
      {/* Slow counter-drift layer so the field never sits still */}
      <motion.div
        key={`${brand}-drift`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduced ? 0 : 1.6, ease: 'linear' }}
        className="drift-b absolute inset-[-20%]"
        style={{
          background: `radial-gradient(50% 45% at calc(100% - var(--glow-pos)), var(--glow-b), transparent)`,
        }}
      />
      {breath > 0 && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(60% 50% at var(--glow-pos), var(--glow-a), transparent)`,
          }}
          animate={reduced ? {} : { opacity: [0.35, 1, 0.35] }}
          transition={{ duration: breath, repeat: Infinity, ease: 'linear' }}
        />
      )}
      {/* Film grain */}
      <div className="grain absolute inset-[-100%]" />
    </div>
  )
}
