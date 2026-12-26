import { CONTACTS } from '../lib/brands'

const COLS = [
  {
    label: 'Practices',
    links: [
      { href: '#/graffitiart', label: 'Graffiti Art LB' },
      { href: '#/wares', label: 'Graffiti Wares' },
      { href: '#/gloweventslb', label: 'Glow Events LB' },
      { href: '#/iwillhandpan', label: 'I Will Handpan' },
    ],
  },
  {
    label: 'Company',
    links: [
      { href: '#/about', label: 'About us' },
      { href: '#/inquire', label: 'Inquire' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative z-10 mt-28 border-t hairline">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/assets/logos/iwillmgmt-160.jpg"
                alt=""
                className="h-8 w-8 rounded-full object-cover"
              />
              <span className="font-display text-[13px]">I WILL MANAGEMENT</span>
            </div>
            <p className="mt-4 max-w-[34ch] text-[13px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              A Beirut creative roster for murals, wearable art, lighting, and live music.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.label}>
              <p className="font-meta">{c.label}</p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-[13px] transition-colors duration-200 hover:text-[var(--text)]"
                      style={{ color: 'var(--muted)' }}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="font-meta">Contact</p>
            <ul className="mt-4 space-y-2.5">
              {[
                CONTACTS.management,
                CONTACTS.graffitiart,
                CONTACTS.gloweventslb,
                CONTACTS.iwillhandpan,
              ].map((e) => (
                <li key={e}>
                  <a
                    href={`mailto:${e}`}
                    className="break-all text-[13px] transition-colors duration-200 hover:text-[var(--text)]"
                    style={{ color: 'var(--muted)' }}
                  >
                    {e}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-6"
        >
          <p className="font-meta">© {new Date().getFullYear()} I Will Management · Beirut</p>
          <div className="flex gap-6">
            {['graffitiart', 'gloweventslb', 'iwillhandpan'].map((id) => (
              <a
                key={id}
                href={`https://instagram.com/${id}`}
                target="_blank"
                rel="noreferrer"
                className="font-meta transition-colors duration-200 hover:text-[var(--text)]"
              >
                @{id} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
