import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../lib/motion'
import { BulletList, CtaBand, SectionHead } from '../components/ui'

const PRODUCTS = [
  {
    title: 'Custom Graffiti Clothing',
    items: [
      'Graffiti-designed T-shirts and hoodies',
      'Custom-painted jackets and clothing',
      'Unique lettering and personalized designs',
      'Limited-edition artistic collections',
    ],
  },
  {
    title: 'Custom Accessories',
    items: [
      'Graffiti-designed caps and hats',
      'Customized bags and accessories',
      'Personalized artwork on selected fashion items',
      'Custom designs for brands and special occasions',
    ],
  },
  {
    title: 'Brand Collaborations',
    items: [
      'Customized merchandise for brands',
      'Graffiti-inspired fashion collections',
      'Special event merchandise',
      'Collaborative designs with artists and businesses',
    ],
  },
  {
    title: 'Personalized Designs',
    items: [
      'Custom names and lettering',
      'Individual artwork based on customer requests',
      'Personalized gifts and artistic fashion pieces',
    ],
  },
]

const GOALS = [
  'Bring graffiti art beyond walls and into fashion',
  'Create a recognizable wearable-art identity',
  'Offer unique alternatives to mass-produced designs',
  'Give customers the opportunity to express their personality through art',
  'Collaborate with fashion brands, artists, and businesses',
  'Develop original collections and expand into international markets',
]

const ABOUT = [
  'Graffiti Wares is a creative fashion and merchandise concept that brings graffiti culture into everyday wear.',
  'We turn clothing and accessories into artistic pieces through original graffiti designs, custom lettering, illustrations, and street-art-inspired artwork.',
  'Each design reflects creativity, individuality, and urban culture — a different way to express yourself through wearable art.',
  'Our concept combines fashion and graffiti, creating unique pieces for people who appreciate artistic expression and original designs.',
]

export default function Wares() {
  const reduced = useReducedMotion()
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-4">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: ease.out }}
        >
          <p className="font-meta">graffiti wares</p>
          <h1 className="font-display mt-6 text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95]">
            Graffiti Wares
          </h1>
          <p className="mt-5 max-w-[40ch] text-[clamp(1.05rem,2vw,1.35rem)] leading-snug" style={{ color: 'var(--muted)' }}>
            Wearable art & custom graffiti designs.
          </p>
        </motion.div>
      </section>

      {/* Banner */}
      <section className="mx-auto mt-10 max-w-6xl px-6">
        <div
          className="card flex items-center justify-center overflow-hidden py-16 md:py-24"
          style={{
            background:
              'radial-gradient(120% 160% at 15% 0%, rgba(255,79,163,0.16), transparent 55%), radial-gradient(100% 140% at 90% 100%, rgba(16,185,129,0.12), transparent 60%), var(--surface)',
          }}
        >
          <p className="font-display px-6 text-center text-[clamp(1.4rem,4vw,2.6rem)] leading-tight">
            Art you can wear.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto mt-28 max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <SectionHead index="01" label="About" title="About the label" />
          <div className="space-y-5 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            {ABOUT.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto mt-28 max-w-6xl px-6">
        <SectionHead index="02" label="Products & services" title="What we make" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((s, i) => (
            <article key={s.title} className="card p-7"
              style={{ animation: reduced ? 'none' : `fadeUp 600ms ${ease.out} ${i * 90}ms backwards` }}>
              <p className="font-meta" style={{ color: 'var(--accent)' }}>{String(i + 1).padStart(2, '0')}</p>
              <h3 className="font-display mt-3 text-2xl">{s.title}</h3>
              <div className="mt-5"><BulletList items={s.items} /></div>
            </article>
          ))}
        </div>
      </section>

      {/* Goals */}
      <section className="mx-auto mt-28 max-w-6xl px-6">
        <SectionHead index="03" label="Goals" title="Where we are going" />
        <div className="mt-12 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {GOALS.map((g, i) => (
            <div key={g} className="flex items-start gap-5 border-t hairline pt-6">
              <span className="font-meta" style={{ color: 'var(--accent)' }}>{String(i + 1).padStart(2, '0')}</span>
              <p className="text-[15px] leading-relaxed">{g}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section className="mx-auto mt-28 max-w-6xl px-6">
        <div className="card p-10 md:p-14"
          style={{ background: 'radial-gradient(110% 150% at 85% 0%, rgba(255,79,163,0.12), transparent 55%), var(--surface)' }}>
          <p className="font-meta" style={{ color: 'var(--accent)' }}>04 / Vision</p>
          <p className="font-display mt-5 max-w-[30ch] text-[clamp(1.5rem,3.5vw,2.4rem)] leading-tight">
            Make graffiti more than an art form on walls — part of everyday culture, fashion, and personal expression.
          </p>
        </div>
      </section>

      <CtaBand
        label="Order or collaborate"
        email="Graffitiart.lb@gmail.com"
        instagram="https://instagram.com/graffitiart.lb"
        brand="wares"
      />
    </div>
  )
}
