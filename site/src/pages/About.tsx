import { motion, useReducedMotion } from 'motion/react'
import { Mail, MapPin } from 'lucide-react'
import { BRANDS } from '../lib/brands'
import { ease } from '../lib/motion'
import { PillLink, SectionHead } from '../components/ui'

const VALUES = [
  {
    title: 'Original work only',
    body: 'Every mural, garment, and performance is designed from scratch for the client and the space. No templates, no recycled stock.',
  },
  {
    title: 'Art as a service',
    body: 'We treat graffiti, light, and sound as professional production services — with concepts, timelines, and delivery you can plan around.',
  },
  {
    title: 'Built in Beirut',
    body: 'Based in Lebanon, working across the Middle East. Local roots, international standards.',
  },
  {
    title: 'One team, many media',
    body: 'Painters, lighting designers, and musicians under one management — so an event can have a wall, a glow, and a soundtrack from a single conversation.',
  },
]

export default function About() {
  const reduced = useReducedMotion()
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-4">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: ease.out }}
        >
          <p className="font-meta">About us</p>
          <h1 className="font-display mt-6 max-w-[18ch] text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95]">
            A creative management company from Beirut
          </h1>
          <p className="mt-6 max-w-[56ch] text-[clamp(1.02rem,2vw,1.25rem)] leading-snug" style={{ color: 'var(--muted)' }}>
            I Will Management brings together graffiti artists, event producers, and handpan musicians
            under one roof. We plan, produce, and deliver artistic experiences for individuals, brands,
            businesses, and event organizers.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-6">
        <SectionHead index="01" label="What we do" title="Four studios, one standard" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {BRANDS.map((b) => (
            <a key={b.id} href={`#/${b.id}`} className="card group block overflow-hidden transition-transform duration-300 hover:-translate-y-1">
              <img src={b.hero.poster} alt={b.wordmark} loading="lazy" className="h-44 w-full object-cover" />
              <div className="p-6">
                <p className="font-meta" style={{ color: 'var(--accent)' }}>{b.domain}</p>
                <h3 className="font-display mt-2 text-xl">{b.tag}</h3>
                <p className="mt-2 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>{b.line}</p>
              </div>
            </a>
          ))}
          <a href="#/wares" className="card group block p-6"
            style={{ background: 'radial-gradient(120% 120% at 20% 0%, rgba(255,79,163,0.10), transparent 55%), var(--surface)' }}>
            <p className="font-meta" style={{ color: 'var(--accent)' }}>graffiti wares</p>
            <h3 className="font-display mt-2 text-xl">Wearable art & custom designs</h3>
            <p className="mt-2 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              Graffiti culture turned into clothing, accessories, and brand collaborations — original pieces you can wear.
            </p>
          </a>
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-6">
        <SectionHead label="How we work" title="Our values" />
        <div className="mt-10 grid gap-x-12 md:grid-cols-2">
          {VALUES.map((v, i) => (
            <div key={v.title} className="border-t hairline py-7">
              <h3 className="font-display text-xl">{v.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-6">
        <div className="card p-10 md:p-14">
          <p className="font-meta" style={{ color: 'var(--accent)' }}>Contact</p>
          <div className="mt-5 flex flex-col gap-4 text-[15px]" style={{ color: 'var(--muted)' }}>
            <p className="flex items-center gap-3"><Mail size={16} style={{ color: 'var(--accent)' }} /> <a href="mailto:Iwillmanagement@gmail.com" className="hover:text-[var(--text)]">Iwillmanagement@gmail.com</a></p>
            <p className="flex items-center gap-3"><MapPin size={16} style={{ color: 'var(--accent)' }} /> Beirut, Lebanon</p>
          </div>
          <div className="mt-8"><PillLink href="#/inquire">Work with us</PillLink></div>
        </div>
      </section>
    </div>
  )
}
