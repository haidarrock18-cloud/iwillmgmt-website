// Lightweight handpan emulation: notes are synthesised with the Web Audio API
// (no audio files). Positions are percentages of the square handpan photo.
// Layout: 9-note D minor handpan (D3 ding + 8 fields around it).

export interface HandpanNote {
  id: string
  label: string
  freq: number
  x: number
  y: number
  r: number
}

const RING: HandpanNote[] = [
  { id: 'a3', label: 'A3', freq: 220.0, x: 49.6, y: 18.6, r: 7.4 },
  { id: 'bb3', label: 'Bb3', freq: 233.08, x: 70.6, y: 25.7, r: 7.6 },
  { id: 'c4', label: 'C4', freq: 261.63, x: 79.0, y: 49.0, r: 7.8 },
  { id: 'd4', label: 'D4', freq: 293.66, x: 70.4, y: 72.0, r: 7.5 },
  { id: 'e4', label: 'E4', freq: 329.63, x: 49.0, y: 78.2, r: 7.2 },
  { id: 'f4', label: 'F4', freq: 349.23, x: 28.6, y: 72.0, r: 7.4 },
  { id: 'g4', label: 'G4', freq: 392.0, x: 21.0, y: 49.0, r: 7.8 },
  { id: 'a4', label: 'A4', freq: 440.0, x: 28.6, y: 25.8, r: 7.4 },
]

export const HANDPAN_NOTES: HandpanNote[] = [
  { id: 'ding', label: 'D3', freq: 146.83, x: 49.0, y: 49.5, r: 12.5 },
  ...RING,
]

/** Short phrase played when the button switches the theme on. */
export const PHRASE = ['ding', 'a3', 'c4', 'd4', 'f4', 'g4', 'e4', 'd4']

export const noteById = (id: string) => HANDPAN_NOTES.find((n) => n.id === id)

// Consonant companion for each note (fifth, fourth or octave in the D minor scale).
const HARMONY: Record<string, string> = {
  ding: 'a3',
  a3: 'ding',
  bb3: 'f4',
  c4: 'g4',
  d4: 'ding',
  e4: 'a4',
  f4: 'c4',
  g4: 'd4',
  a4: 'd4',
}

/** Harmonised companion note for the given note id, if one exists. */
export const harmonyNote = (id: string) => {
  const companion = HARMONY[id]
  return companion ? noteById(companion) : undefined
}

/** Random 6-note melody: the ding, then a short walk around the ring. */
export function randomMelody(): string[] {
  const ring = RING.map((n) => n.id)
  const melody = ['ding']
  let i = Math.floor(Math.random() * ring.length)
  melody.push(ring[i])
  while (melody.length < 6) {
    const step = [-2, -1, 1, 2][Math.floor(Math.random() * 4)]
    i = (i + step + ring.length) % ring.length
    melody.push(ring[i])
  }
  return melody
}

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

/** Play one note. level (0–1) scales its volume, e.g. for soft harmony notes. */
export function playHandpanNote(freq: number, level = 1) {
  const ac = getCtx()
  if (!ac || !master) return
  const t = ac.currentTime
  const out = ac.createGain()
  out.gain.value = 0.5 * level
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
