import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Check, Mail } from 'lucide-react'
import { ease } from '../lib/motion'
import { CONTACTS } from '../lib/brands'

const DESTINATIONS: Record<string, string> = {
  'graffitiart': CONTACTS.graffitiart,
  'gloweventslb': CONTACTS.gloweventslb,
  'iwillhandpan': CONTACTS.iwillhandpan,
  'general': CONTACTS.management,
}

export default function Inquire() {
  const reduced = useReducedMotion()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', brand: 'general', date: '', message: '' })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const to = DESTINATIONS[form.brand]
    const subject = encodeURIComponent(`Inquiry — ${form.brand === 'general' ? 'I Will Management' : form.brand} — ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nStudio: ${form.brand}\nDate: ${form.date || '—'}\n\n${form.message}`
    )
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div className="mx-auto max-w-3xl px-6 pt-20 pb-10">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: ease.out }}
      >
        <p className="font-meta">Inquire</p>
        <h1 className="font-display mt-6 text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95]">
          Start a project
        </h1>
        <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          Tell us about your space, event, or idea. Pick the studio below and your message will open
          in your mail app, addressed to the right team.
        </p>
      </motion.div>

      {sent ? (
        <div className="card mt-12 flex flex-col items-center gap-4 p-12 text-center">
          <Check size={28} style={{ color: 'var(--accent)' }} />
          <p className="font-display text-2xl">Your mail app should be open.</p>
          <p className="text-[14px]" style={{ color: 'var(--muted)' }}>
            If nothing happened, write to us directly at{' '}
            <a href="mailto:Iwillmanagement@gmail.com" className="hover:text-[var(--text)]">Iwillmanagement@gmail.com</a>
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-12 space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="font-meta mb-2 block">Name</span>
              <input required className="field" placeholder="Your name" value={form.name} onChange={set('name')} />
            </label>
            <label className="block">
              <span className="font-meta mb-2 block">Email</span>
              <input required type="email" className="field" placeholder="you@email.com" value={form.email} onChange={set('email')} />
            </label>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="font-meta mb-2 block">Studio</span>
              <select className="field" value={form.brand} onChange={set('brand')}>
                <option value="general">I Will Management (general)</option>
                <option value="graffitiart">graffitiart.lb — murals & live art</option>
                <option value="gloweventslb">gloweventslb — lighting & events</option>
                <option value="iwillhandpan">iwillhandpan — live handpan music</option>
              </select>
            </label>
            <label className="block">
              <span className="font-meta mb-2 block">Date (optional)</span>
              <input type="date" className="field" value={form.date} onChange={set('date')} />
            </label>
          </div>
          <label className="block">
            <span className="font-meta mb-2 block">Message</span>
            <textarea required rows={6} className="field" placeholder="Tell us about the space, event, or idea…" value={form.message} onChange={set('message')} />
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] transition-transform duration-200 hover:-translate-y-0.5"
            style={{ background: 'var(--accent)', color: '#0a0a0c' }}
          >
            <Mail size={15} /> Send inquiry
          </button>
        </form>
      )}

      <div className="mt-16 border-t hairline pt-8">
        <p className="font-meta mb-4">Or write directly</p>
        <ul className="space-y-2 text-[14px]" style={{ color: 'var(--muted)' }}>
          <li><a className="hover:text-[var(--text)]" href="mailto:Iwillmanagement@gmail.com">Iwillmanagement@gmail.com</a> — management & general</li>
          <li><a className="hover:text-[var(--text)]" href="mailto:Graffitiart.lb@gmail.com">Graffitiart.lb@gmail.com</a> — murals & live graffiti</li>
          <li><a className="hover:text-[var(--text)]" href="mailto:Glowevents.lb@gmail.com">Glowevents.lb@gmail.com</a> — lighting & events</li>
          <li><a className="hover:text-[var(--text)]" href="mailto:Iwillhandpan@gmail.com">Iwillhandpan@gmail.com</a> — handpan shows</li>
        </ul>
      </div>
    </div>
  )
}
