import { useEffect, useRef, useState } from 'react'
import { HANDPAN_NOTES, PHRASE, noteById, playHandpanNote } from '../lib/handpan'

const STEP_MS = 230

/** Interactive handpan. Pass a new playSignal to play the short phrase again. */
export default function Handpan({ playSignal }: { playSignal: number }) {
  const [active, setActive] = useState<string | null>(null)
  const phraseTimers = useRef<number[]>([])
  const flashTimers = useRef<Record<string, number>>({})

  const flash = (id: string) => {
    setActive(id)
    window.clearTimeout(flashTimers.current[id])
    flashTimers.current[id] = window.setTimeout(() => {
      setActive((cur) => (cur === id ? null : cur))
    }, 300)
  }

  const hit = (id: string) => {
    const note = noteById(id)
    if (!note) return
    playHandpanNote(note.freq)
    flash(id)
  }

  useEffect(() => {
    if (!playSignal) return
    const timers = phraseTimers.current
    PHRASE.forEach((id, i) => {
      timers.push(window.setTimeout(() => hit(id), i * STEP_MS))
    })
    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      timers.length = 0
    }
    // hit() only uses stable refs and state setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playSignal])

  useEffect(() => {
    const flashes = flashTimers.current
    return () => {
      Object.values(flashes).forEach((t) => window.clearTimeout(t))
    }
  }, [])

  return (
    <div className="card handpan-panel mt-8 p-6 md:max-w-2xl md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="font-meta" style={{ color: 'var(--accent)' }}>
          iwillhandpan · D minor · 9 notes
        </p>
        <p className="font-meta">Tap a field to play it</p>
      </div>
      <div className="handpan-wrap mx-auto mt-2 w-full max-w-[440px]">
        <svg
          viewBox="0 0 360 280"
          role="group"
          aria-label="Playable handpan. Tap a note field to play it."
          className="handpan-svg"
        >
          <defs>
            <radialGradient id="hp-shell" cx="42%" cy="30%" r="80%">
              <stop offset="0%" stopColor="#7b6128" />
              <stop offset="45%" stopColor="#3c2f14" />
              <stop offset="100%" stopColor="#120d06" />
            </radialGradient>
            <radialGradient id="hp-inner" cx="50%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#5e4a1f" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#120d06" stopOpacity="0.9" />
            </radialGradient>
            <radialGradient id="hp-dimple" cx="42%" cy="34%" r="72%">
              <stop offset="0%" stopColor="#b08d3c" />
              <stop offset="55%" stopColor="#5a451d" />
              <stop offset="100%" stopColor="#231b0c" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="140" rx="166" ry="131" fill="url(#hp-shell)" stroke="rgba(232,230,225,0.32)" strokeWidth="2" />
          <ellipse cx="180" cy="138" rx="150" ry="116" fill="url(#hp-inner)" stroke="rgba(232,230,225,0.14)" strokeWidth="1" />
          {HANDPAN_NOTES.map((note) => (
            <g
              key={note.id}
              role="button"
              tabIndex={0}
              aria-label={`Play ${note.label}`}
              className={`hp-field${active === note.id ? ' is-active' : ''}`}
              onClick={() => hit(note.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  hit(note.id)
                }
              }}
            >
              <circle className="hp-ring" cx={note.x} cy={note.y} r={note.r + 3} />
              <circle className="hp-dimple" cx={note.x} cy={note.y} r={note.r} fill="url(#hp-dimple)" />
              <text className="hp-label" x={note.x} y={note.y + 4} textAnchor="middle">
                {note.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}
