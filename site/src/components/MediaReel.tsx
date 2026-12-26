import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { brandById, type BrandId } from '../lib/brands'
import { brandPhysics, ease } from '../lib/motion'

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
  const b = brandById(brand)
  const p = brandPhysics[brand]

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
          initial={reduced ? false : { opacity: 0, y: reduced ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: p.switchDuration / 1000, ease: ease.out }}
          className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none]"
        >
          {b.reel.map((item, i) => (
            <motion.div
              key={item.src}
              initial={reduced ? false: { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduced ? 0 : i * p.stagger, duration: 0.5, ease: ease.out }}
            >
              <ReelItem
                item={item}
                playing={hovered === item.src}
                onHover={(pl) => setHovered(pl ? item.src : null)}
              />
            </motion.div>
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
