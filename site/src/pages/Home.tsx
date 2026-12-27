import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { BRANDS } from '../lib/brands'
import { ease } from '../lib/motion'
import { PillLink, SectionHead } from '../components/ui'
import AutoVideo from '../components/AutoVideo'

export default function Home() {
  const reduced = useReducedMotion()
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-24 pb-8 md:pt-32">
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: ease.out }}
          className="font-meta"
        >
          Beirut · Lebanon & Middle East
        </motion.p>
        <h1 className="font-display mt-6 max-w-[14ch] pr-4 text-[clamp(2rem,10vw,7.5rem)] leading-[0.94] md:pr-0 md:text-[clamp(3rem,9vw,7.5rem)] md:leading-[0.92]">
          I Will Management
        </h1>
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: ease.out }}
          className="mt-7 max-w-[52ch] text-[clamp(1.05rem,2.2vw,1.35rem)] leading-snug"
          style={{ color: 'var(--muted)' }}
        >
          A creative management company turning walls, light, and sound into professional
          artistic experiences — murals, events, live music, and wearable art.
        </motion.p>
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <PillLink href="#/inquire">Inquire</PillLink>
          <PillLink href="#/about" ghost>About us</PillLink>
        </motion.div>
      </section>

      {/* Brand strip */}
      <section className="mx-auto mt-14 max-w-6xl px-6">
        <SectionHead label="Studios" title="What we do" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BRANDS.map((b, i) => (
            <motion.a
              key={b.id}
              href={`#/${b.id}`}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: ease.out }}
              className="card group block overflow-hidden"
            >
              <div className="relative h-52 overflow-hidden">
                <AutoVideo
                  brand={b.id}
                  variant="preview"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(6,6,8,0.65), transparent 50%)' }}
                />
                <span
                  className="font-meta absolute right-4 bottom-3 flex items-center gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ color: 'var(--accent)' }}
                >
                  view studio <ArrowUpRight size={13} />
                </span>
              </div>
              <div className="p-6">
                <p className="font-meta" style={{ color: 'var(--accent)' }}>
                  {b.domain}
                </p>
                <h3 className="font-display mt-2 text-xl">{b.tag}</h3>
                <p className="mt-2 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {b.line}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Wares teaser */}
        <motion.a
          href="#/wares"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: ease.out }}
          className="card group mt-6 flex flex-col gap-4 p-7 transition-transform duration-300 hover:-translate-y-1 md:flex-row md:items-center md:justify-between"
          style={{ background: 'radial-gradient(120% 140% at 10% 0%, rgba(255,79,163,0.12), transparent 55%), var(--surface)' }}
        >
          <div>
            <p className="font-meta" style={{ color: 'var(--accent)' }}>graffiti wares</p>
            <h3 className="font-display mt-2 text-2xl">Wearable art & custom graffiti designs</h3>
            <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              Clothing, accessories, and brand collaborations — graffiti culture you can wear.
            </p>
          </div>
          <span
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border hairline px-6 py-3 text-[12px] font-medium uppercase tracking-[0.14em] transition-transform duration-200 group-hover:-translate-y-0.5 md:self-auto"
            style={{ color: 'var(--text)' }}
          >
            Explore wares <span aria-hidden>→</span>
          </span>
        </motion.a>
      </section>

      {/* About teaser */}
      <section className="mx-auto mt-28 max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <SectionHead label="About us" title="One team, many media" />
          <div>
            <p className="text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              I Will Management is a Beirut-based creative company. Under one roof we run a graffiti
              and mural studio, a live graffiti and events production team, a handpan music act, and a
              wearable-art label. We work with individuals, brands, businesses, and event organizers to
              plan and deliver original artistic experiences — from a single feature wall to a full
              event with paint, light, and sound.
            </p>
            <div className="mt-7 flex gap-4">
              <PillLink href="#/about" ghost>More about us</PillLink>
              <PillLink href="#/inquire" ghost>Start a project</PillLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
