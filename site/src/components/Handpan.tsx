import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { X } from 'lucide-react'
import { ease } from '../lib/motion'
import {
  HANDPAN_NOTES,
  harmonyNote,
  noteById,
  playHandpanNote,
  randomMelody,
} from '../lib/handpan'

const STEP_MS = 280

/** Full-screen handpan view. Plays a random harmonised melody on open. */
export default function Handpan({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [active, setActive] = useState<string | null>(null)
  const melodyTimers = useRef<number[]>([])
  const flashTimers = useRef<Record<string, number>>({})
  const reduced = useReducedMotion()

  const flash = (id: string) => {
    setActive(id)
    window.clearTimeout(flashTimers.current[id])
    flashTimers.current[id] = window.setTimeout(() => {
      setActive((cur) => (cur === id ? null : cur))
    }, 320)
  }

  const hit = (id: string) => {
    const note = noteById(id)
    if (!note) return
    playHandpanNote(note.freq)
    flash(id)
  }

  const stopMelody = () => {
    melodyTimers.current.forEach((t) => window.clearTimeout(t))
    melodyTimers.current = []
  }

  const playMelody = () => {
    stopMelody()
    randomMelody().forEach((id, i) => {
      melodyTimers.current.push(
        window.setTimeout(() => {
          const note = noteById(id)
          if (!note) return
          playHandpanNote(note.freq)
          flash(id)
          const companion = harmonyNote(id)
          if (companion) {
            melodyTimers.current.push(
              window.setTimeout(() => playHandpanNote(companion.freq, 0.42), 65)
            )
          }
        }, i * STEP_MS)
      )
    })
  }

  // Play a fresh melody each time the view opens.
  useEffect(() => {
    if (!open) return
    playMelody()
    return stopMelody
    // playMelody only uses stable refs and state setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Close on Escape and lock page scroll while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    const flashes = flashTimers.current
    return () => {
      Object.values(flashes).forEach((t) => window.clearTimeout(t))
    }
  }, [])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="hp-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive handpan"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.3, ease: ease.out }}
        >
          <motion.div
            className="hp-overlay-inner"
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.45, ease: ease.out }}
          >
            <div className="flex items-center justify-between gap-4">
              <p className="font-meta" style={{ color: 'var(--accent)' }}>
                iwillhandpan · D minor · 9 notes
              </p>
              <button type="button" className="hp-close" onClick={onClose} aria-label="Close handpan">
                <X size={15} aria-hidden /> Close
              </button>
            </div>

            <div className="handpan-stage hp-stage">
              <img
                src="/assets/handpan/handpan.webp"
                alt="Handpan"
                width={900}
                height={900}
                draggable={false}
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
              <button type="button" className="hp-melody" onClick={playMelody}>
                Play a random melody
              </button>
            </div>

            <p className="font-meta text-center" style={{ color: 'var(--muted)' }}>
              Or tap a note field to play it
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
