import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { brandById, type BrandId } from '../lib/brands'

const MOBILE_QUERY = '(max-width: 767px)'

/**
 * Brand video that only loads and plays while it is on screen.
 * - hero loops are portrait 9:16 (desktop 1080x1920, mobile 720x1280), preview is 16:9
 * - reduced motion users get the poster image only (no video download)
 */
export default function AutoVideo({
  brand,
  variant = 'hero',
  className = '',
}: {
  brand: BrandId
  variant?: 'hero' | 'preview'
  className?: string
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)
  const b = brandById(brand)
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
  )

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const update = () => setMobile(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const src =
    variant === 'preview' ? b.hero.preview : mobile ? b.hero.videoMobile : b.hero.video
  const poster =
    variant === 'preview' ? b.hero.poster : mobile ? b.hero.posterMobile : b.hero.poster

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.2 }
    )
    io.observe(video)
    return () => io.disconnect()
  }, [reduced, src])

  if (reduced) {
    return <img src={poster} alt="" loading="lazy" decoding="async" className={className} />
  }

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      className={className}
    />
  )
}
