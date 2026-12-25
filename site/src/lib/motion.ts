import type { Transition, Variants } from 'motion/react'
import type { BrandId } from './brands'

export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inout: [0.87, 0, 0.13, 1] as const,
  spring: [0.34, 1.3, 0.64, 1] as const,
  in: [0.7, 0, 0.84, 0] as const,
}

export interface BrandPhysics {
  switchDuration: number
  stagger: number
  jitter: number
  glowBreath: number
  ring: boolean
}

export const brandPhysics: Record<BrandId, BrandPhysics> = {
  graffitiart: { switchDuration: 600, stagger: 0.06, jitter: 12, glowBreath: 0, ring: false },
  gloweventslb: { switchDuration: 600, stagger: 0.04, jitter: 0, glowBreath: 4, ring: false },
  iwillhandpan: { switchDuration: 900, stagger: 0.12, jitter: 0, glowBreath: 0, ring: true },
}

export const switchTransition = (id: BrandId, reduced: boolean): Transition =>
  reduced
    ? { duration: 0 }
    : { duration: brandPhysics[id].switchDuration / 1000, ease: ease.inout }

export const wordVariants = (id: BrandId, reduced: boolean): Variants => {
  const p = brandPhysics[id]
  return {
    hidden: reduced ? { opacity: 0 } : { opacity: 0, y: p.jitter, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: reduced
        ? { duration: 0 }
        : { duration: p.switchDuration / 1000, ease: ease.out, delay: p.stagger },
    },
    exit: reduced
      ? { opacity: 0, transition: { duration: 0 } }
      : { opacity: 0, y: -p.jitter, filter: 'blur(6px)', transition: { duration: 0.35, ease: ease.in } },
  }
}
