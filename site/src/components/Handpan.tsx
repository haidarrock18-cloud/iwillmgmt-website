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
    <div className="card handpan-panel mt-8 p-5 md:max-w-xl md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="font-meta" style={{ color: 'var(--accent)' }}>
          iwillhandpan · D minor · 9 notes
        </p>
        <p className="font-meta">Tap a field to play it</p>
      </div>
      <div className="handpan-stage mt-3">
        <img
          src="/assets/handpan/handpan.webp"
          alt=""
          width={900}
          height={900}
          draggable={false}
          loading="lazy"
          decoding="async"
          className="handpan-photo"
        />
        {HANDPAN_NOTES.map((note) => (
          <button
            key={note.id}
            type="button"
            aria-label={`Play ${note.label}`}
            className={`hp-field${active === note.id ? ' is-active' : ''}`}
            style={{
              left: `${note.x}%`,
              top: `${note.y}%`,
              width: `${note.r * 2}%`,
              height: `${note.r * 2}%`,
            }}
            onClick={() => hit(note.id)}
          >
            <span className="hp-label">{note.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
