import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { brandById, type BrandId } from '../lib/brands'
import { brandPhysics, ease } from '../lib/motion'

const AUTO_SPEED = 28 // px per second

function ReelItem({
  item,
  playing,
  onHover,
}: {
  item: { kind: 'video' | 'image'; src: string; poster?: string }
  playing: boolean
  onHover: (playing: boolean) => void
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const ratio = item.kind === 'video' ? '9 / 16' : '4 / 5'
  const width = item.kind === 'video' ? 236 : 300

  return (
    <figure
      className="group relative h-[380px] shrink-0 overflow-hidden rounded-sm"
      style={{ width, aspectRatio: ratio }}
      onMouseEnter={() => {
        onHover(true)
        ref.current?.play().catch(() => {})
      }}
      onMouseLeave={() => {
        onHover(false)
        if (ref.current) {
          ref.current.pause()
          ref.current.currentTime = 0
        }
      }}
    >
      {item.kind === 'video' ? (
        <video
          ref={ref}
          src={item.src}
          poster={item.poster}
          muted
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
        />
      ) : (
        <img
          src={item.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
        />
      )}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: 'inset 0 0 0 1px var(--accent)' }}
      />
      {!playing && item.kind === 'video' && (
        <span className="font-meta absolute bottom-2 right-2 opacity-60">hover</span>
      )}
    </figure>
  )
}

export default function MediaReel({
  brand,
  onSwitch,
}: {
  brand: BrandId
  onSwitch?: (id: BrandId) => void
}) {
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState<string | null>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)
  // Touch screens send fake mouse events, so hover-pause would stick there.
  const canHover = useRef(
    typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches,
  )
  const b = brandById(brand)
  const p = brandPhysics[brand]
  const copies = reduced ? 1 : 2

  // Slide the row automatically; the second copy makes the loop seamless.
  useEffect(() => {
    if (reduced) return
    const el = scrollerRef.current
    if (!el) return
    el.scrollLeft = 0
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now
      if (!pausedRef.current && !document.hidden) {
        const half = el.scrollWidth / 2
        if (half > el.clientWidth + 1) {
          let next = el.scrollLeft + (AUTO_SPEED * dt) / 1000
          if (next >= half) next -= half
          el.scrollLeft = next
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduced, brand])

  const pause = (paused: boolean) => {
    pausedRef.current = paused
  }

  return (
    <motion.section
      initial={false}
      animate={{ x: hovered ? p.jitter * 0.4 : 0 }}
      transition={{ duration: 0.4, ease: ease.out }}
      className="relative mt-14"
    >
      <div className="reel-mask overflow-hidden">
        <motion.div
          key={brand}
          ref={scrollerRef}
          initial={reduced ? false : { opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: p.switchDuration / 1000, ease: ease.out }}
          className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] scrollbar-none"
          onMouseEnter={() => {
            if (canHover.current) pause(true)
          }}
          onMouseLeave={() => {
            pause(false)
            setHovered(null)
          }}
          onTouchStart={() => pause(true)}
          onTouchEnd={() => pause(false)}
          onTouchCancel={() => pause(false)}
          onFocusCapture={() => pause(true)}
          onBlurCapture={() => pause(false)}
        >
          {Array.from({ length: copies }, (_, copy) => (
            <div
              key={copy}
              className="flex shrink-0 gap-3"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {b.reel.map((item, i) => {
                const key = `${copy}-${item.src}`
                return (
                  <motion.div
                    key={key}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduced ? 0 : (copy * b.reel.length + i) * p.stagger,
                      duration: 0.5,
                      ease: ease.out,
                    }}
                  >
                    <ReelItem
                      item={item}
                      playing={hovered === key}
                      onHover={(pl) => setHovered(pl ? key : null)}
                    />
                  </motion.div>
                )
              })}
            </div>
          ))}
        </motion.div>
      </div>
      <div className="mt-3 flex items-center justify-between px-1">
        <p className="font-meta">
          {b.domain} · {b.reel.length} pieces
        </p>
        <div className="flex gap-4">
          {(['graffitiart', 'gloweventslb', 'iwillhandpan'] as BrandId[])
            .filter(() => onSwitch)
            .map((id) => (
            <button
              key={id}
              onClick={() => onSwitch?.(id)}
              className="font-meta transition-colors duration-200 hover:text-[var(--text)]"
              style={{ color: id === brand ? 'var(--accent)' : undefined }}
            >
              {id === 'graffitiart' ? 'street' : id === 'gloweventslb' ? 'light' : 'sound'}
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
