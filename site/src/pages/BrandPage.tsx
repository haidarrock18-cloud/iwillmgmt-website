import { useCallback, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Music2, Paintbrush, Sparkles, type LucideIcon } from 'lucide-react'
import { BRAND_CONTENT, brandById, WARES, type BrandId } from '../lib/brands'
import { ease } from '../lib/motion'
import { unlockHandpanAudio } from '../lib/handpan'
import { BulletList, CtaBand, PillLink, Reveal, SectionHead } from '../components/ui'
import MediaReel from '../components/MediaReel'
import AutoVideo from '../components/AutoVideo'
import Handpan from '../components/Handpan'

const THEME_META: Record<BrandId, { label: string; activeLabel: string; Icon: LucideIcon }> = {
  graffitiart: { label: 'Graffiti wall', activeLabel: 'Exit graffiti wall', Icon: Paintbrush },
  gloweventslb: { label: 'Neon mode', activeLabel: 'Exit neon mode', Icon: Sparkles },
  iwillhandpan: { label: 'Play handpan', activeLabel: 'Close handpan', Icon: Music2 },
}

export default function BrandPage({
  brandId,
  themeActive,
  onToggleTheme,
}: {
  brandId: BrandId
  themeActive: boolean
  onToggleTheme: (id: BrandId) => void
}) {
  const b = brandById(brandId)
  const c = BRAND_CONTENT[brandId]
  const reduced = useReducedMotion()
  const meta = THEME_META[brandId]
  const ThemeIcon = meta.Icon
  const [handpanOpen, setHandpanOpen] = useState(false)

  const closeHandpan = useCallback(() => {
    setHandpanOpen(false)
    if (themeActive) onToggleTheme('iwillhandpan')
  }, [themeActive, onToggleTheme])

  const toggleTheme = () => {
    if (brandId === 'iwillhandpan') {
      if (handpanOpen) {
        closeHandpan()
        return
      }
      unlockHandpanAudio()
      setHandpanOpen(true)
      if (!themeActive) onToggleTheme('iwillhandpan')
      return
    }
    onToggleTheme(brandId)
  }

  return (
    <div>
      {/* Page header */}
      <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
        <div className="flex items-center gap-4">
          <span className="h-px w-10" style={{ background: 'var(--accent)' }} />
          <p className="font-meta">
            {b.domain}
          </p>
        </div>
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, ease: ease.out }}
          className="font-display mt-8 text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95]"
        >
          {b.wordmark}
        </motion.h1>
        <p
          className="mt-5 max-w-[38ch] text-[clamp(1.05rem,2vw,1.35rem)] leading-snug"
          style={{ color: 'var(--muted)' }}
        >
          {c.headline}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={themeActive}
            className={`theme-toggle${themeActive ? ' is-on' : ''}`}
          >
            <ThemeIcon size={14} aria-hidden />
            {themeActive ? meta.activeLabel : meta.label}
          </button>
        </div>
        {brandId === 'iwillhandpan' && (
          <Handpan open={handpanOpen} onClose={closeHandpan} />
        )}
      </section>

      {/* Hero reel (original 9:16 portrait) + About, revealed on scroll */}
      <section className="mx-auto mt-12 max-w-6xl px-6 md:mt-16">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-14 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-[360px] md:max-w-none">
            <div
              className="relative overflow-hidden rounded-sm"
              style={{ border: 'var(--hair) solid var(--line)', aspectRatio: '9 / 16' }}
            >
              <AutoVideo
                brand={brandId}
                className="block h-full w-full object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(6,6,8,0.7) 0%, transparent 45%)',
                }}
              />
              <a
                href={`https://instagram.com/${b.id}`}
                target="_blank"
                rel="noreferrer"
                className="font-meta absolute bottom-4 left-4 flex items-center gap-2 transition-colors duration-200 hover:text-[var(--text)]"
              >
                <span aria-hidden style={{ color: 'var(--accent)' }}>◉</span> @{b.domain}
              </a>
              <img
                src={b.logo}
                alt={b.wordmark}
                className="absolute right-4 bottom-4 h-12 w-12 rounded-full object-cover md:h-16 md:w-16"
                style={{ border: '1px solid var(--line)' }}
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHead label="About" title={c.aboutTitle} />
            </Reveal>
            <div className="mt-7 space-y-5 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              {c.about.map((p, i) => (
                <Reveal key={p.slice(0, 24)} delay={0.08 + i * 0.1}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto mt-28 max-w-6xl px-6">
        <SectionHead label="Services" title={c.servicesTitle} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {c.services.map((s, i) => (
            <article
              key={s.title}
              className="card p-7"
              style={
                {
                  animation: reduced
                    ? 'none'
                    : `fadeUp 600ms ${ease.out} ${i * 90}ms backwards`,
                  transition: `border-color 300ms ${ease.out}, transform 400ms ${ease.out}`,
                } as React.CSSProperties
              }
            >
              <h3 className="font-display mt-3 text-2xl">{s.title}</h3>
              <div className="mt-5">
                <BulletList items={s.items} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Wares subsection (graffitiart only) */}
      {brandId === 'graffitiart' && (
        <section className="mx-auto mt-28 max-w-6xl px-6">
          <SectionHead label="Wares" title={WARES.wordmark} />
          <div className="card mt-10 p-7 md:p-10">
            <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center">
              <div>
                <p className="font-meta" style={{ color: 'var(--accent)' }}>{WARES.tagline}</p>
                <p className="mt-4 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {WARES.about[1]}
                </p>
                <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {WARES.products.map((p) => (
                    <li key={p.title} className="flex gap-3 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                      <span aria-hidden style={{ color: 'var(--accent)' }}>—</span>
                      <span>{p.title}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <PillLink href="#/wares">Explore Graffiti Wares</PillLink>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {WARES.media.map((m, i) => (
                  <img
                    key={m.image}
                    src={m.image}
                    alt={i === 0 ? 'Graffiti Wares custom artwork' : ''}
                    loading="lazy"
                    decoding="async"
                    className={`w-full rounded-sm object-cover ${i === 0 ? 'col-span-2 aspect-[4/3]' : 'aspect-[4/5]'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Goals */}
      <section className="mx-auto mt-28 max-w-6xl px-6">
        <SectionHead label="Goals" title={c.goalsTitle} />
        <div className="mt-12 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {c.goals.map((g) => (
            <div key={g} className="flex items-start gap-5 border-t pt-6" style={{ borderColor: 'var(--line)' }}>
              <p className="text-[15px] leading-relaxed">{g}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reel */}
      <section className="mx-auto mt-28 max-w-6xl px-6">
        <SectionHead label="Reel" title="Our Work" />
        <div className="mt-10">
          <MediaReel brand={brandId} />
        </div>
      </section>

      <CtaBand
        label={c.cta}
        email={c.email}
        instagram={`https://instagram.com/${b.id}`}
        brand={c.ctaBrand ?? brandId}
      />
    </div>
  )
}
