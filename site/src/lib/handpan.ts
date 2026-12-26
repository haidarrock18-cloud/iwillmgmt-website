// Lightweight handpan emulation: notes are synthesised with the Web Audio API
// (no audio files) and laid out like a 9-note D minor handpan (D3 ding + 8 fields).

export interface HandpanNote {
  id: string
  label: string
  freq: number
  x: number
  y: number
  r: number
}

const RING: { id: string; label: string; freq: number }[] = [
  { id: 'a3', label: 'A3', freq: 220.0 },
  { id: 'bb3', label: 'Bb3', freq: 233.08 },
  { id: 'c4', label: 'C4', freq: 261.63 },
  { id: 'd4', label: 'D4', freq: 293.66 },
  { id: 'e4', label: 'E4', freq: 329.63 },
  { id: 'f4', label: 'F4', freq: 349.23 },
  { id: 'g4', label: 'G4', freq: 392.0 },
  { id: 'a4', label: 'A4', freq: 440.0 },
]

const CX = 180
const CY = 130
const RX = 92
const RY = 60

export const HANDPAN_NOTES: HandpanNote[] = [
  { id: 'ding', label: 'D3', freq: 146.83, x: CX, y: CY + 3, r: 31 },
  ...RING.map((n, i) => {
    const a = (-90 + i * 45) * (Math.PI / 180)
    return {
      ...n,
      x: Number((CX + RX * Math.cos(a)).toFixed(1)),
      y: Number((CY + RY * Math.sin(a)).toFixed(1)),
      r: 23,
    }
  }),
]

/** Short phrase played when the button switches the theme on. */
export const PHRASE = ['ding', 'a3', 'c4', 'd4', 'f4', 'g4', 'e4', 'd4']

export const noteById = (id: string) => HANDPAN_NOTES.find((n) => n.id === id)

// [frequency ratio, amplitude, decay seconds] — fundamental, octave, twelfth, shimmer.
const PARTIALS: [number, number, number][] = [
  [1, 1.0, 2.8],
  [2, 0.32, 1.5],
  [3, 0.12, 0.85],
  [2.39, 0.07, 0.5],
]

let ctx: AudioContext | null = null
let master: GainNode | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0.55
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/** Call from a click handler so the browser allows audio playback. */
export function unlockHandpanAudio() {
  getCtx()
}

export function playHandpanNote(freq: number) {
  const ac = getCtx()
  if (!ac || !master) return
  const t = ac.currentTime
  const out = ac.createGain()
  out.gain.value = 0.5
  out.connect(master)
  for (const [ratio, amp, decay] of PARTIALS) {
    const osc = ac.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = freq * ratio
    const env = ac.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(amp * 0.4, t + 0.006)
    env.gain.exponentialRampToValueAtTime(0.0001, t + decay)
    osc.connect(env)
    env.connect(out)
    osc.start(t)
    osc.stop(t + decay + 0.05)
  }
  window.setTimeout(() => out.disconnect(), 3200)
}
