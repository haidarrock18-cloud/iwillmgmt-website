// Regenerates the web media served from public/assets.
// Sources: raw-assets/site-public-originals (hero originals, images).
// Run from anywhere: node scripts/optimize-media.mjs
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, renameSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import ffmpegPath from 'ffmpeg-static'
import sharp from 'sharp'

const here = dirname(fileURLToPath(import.meta.url))
const site = resolve(here, '..')
const origin = resolve(site, '..', 'raw-assets', 'site-public-originals')
const out = join(site, 'public', 'assets')

// Hero loops: 12s landscape (desktop) + 12s portrait (mobile) + 6s preview for the home cards.
// Offsets are seconds into the 1080x1920 original.
const HEROES = {
  graffitiart: { start: 17.5, duration: 12, previewStart: 23.5, previewDuration: 6 },
  gloweventslb: { start: 9.5, duration: 12, previewStart: 13, previewDuration: 6 },
  iwillhandpan: { start: 10, duration: 12, previewStart: 12.5, previewDuration: 6 },
}

const FF = ffmpegPath
const ff = (args) => execFileSync(FF, ['-y', '-hide_banner', '-loglevel', 'error', ...args])

function encodeHeroes() {
  for (const [id, cfg] of Object.entries(HEROES)) {
    const src = join(origin, 'heroes', `${id}-hero.mp4`)
    if (!existsSync(src)) throw new Error(`Missing source: ${src}`)
    const dir = join(out, 'heroes')

    // Desktop: 1080x608 (16:9) centre crop, matches the wide hero frame.
    ff(['-ss', String(cfg.start), '-t', String(cfg.duration), '-i', src, '-an',
      '-vf', 'crop=1080:608,scale=1080:608:flags=lanczos',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-profile:v', 'main', '-level', '4.0',
      '-pix_fmt', 'yuv420p', '-g', '48', '-movflags', '+faststart',
      join(dir, `${id}-hero.mp4`)])

    // Mobile: 480x854 portrait.
    ff(['-ss', String(cfg.start), '-t', String(cfg.duration), '-i', src, '-an',
      '-vf', 'scale=480:854:flags=lanczos',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '31', '-profile:v', 'main', '-level', '4.0',
      '-pix_fmt', 'yuv420p', '-g', '48', '-movflags', '+faststart',
      join(dir, `${id}-hero-mobile.mp4`)])

    // Home card preview: short 640x360 loop.
    ff(['-ss', String(cfg.previewStart), '-t', String(cfg.previewDuration), '-i', src, '-an',
      '-vf', 'crop=1080:608,scale=640:360:flags=lanczos',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-profile:v', 'main', '-level', '3.1',
      '-pix_fmt', 'yuv420p', '-g', '48', '-movflags', '+faststart',
      join(dir, `${id}-preview.mp4`)])

    // Posters: frame from the start of each loop.
    ff(['-ss', String(cfg.start + 0.5), '-i', src, '-frames:v', '1',
      '-vf', 'crop=1080:608', '-q:v', '4', join(dir, `${id}-poster.jpg`)])
    ff(['-ss', String(cfg.start + 0.5), '-i', src, '-frames:v', '1',
      '-vf', 'scale=480:854:flags=lanczos', '-q:v', '5', join(dir, `${id}-poster-mobile.jpg`)])
    console.log(`heroes ${id}: done`)
  }
}

async function optimizeImages() {
  for (const brand of ['graffitiart', 'gloweventslb', 'iwillhandpan']) {
    const dir = join(out, brand)
    for (const name of readdirSync(dir)) {
      const file = join(dir, name)
      // Reel stills: 900px -> 600px wide (shown at 300 CSS px max).
      if (/^img\d+\.jpg$/.test(name)) {
        const tmp = `${file}.tmp`
        await sharp(file).resize({ width: 600, withoutEnlargement: true })
          .jpeg({ quality: 78, mozjpeg: true }).toFile(tmp)
        renameSync(tmp, file)
      }
      // Clip posters: cap at 360px wide (shown at 236 CSS px max).
      if (/^clip\d+\.jpg$/.test(name)) {
        const meta = await sharp(file).metadata()
        const width = Math.min(meta.width ?? 360, 360)
        const tmp = `${file}.tmp`
        await sharp(file).resize({ width, withoutEnlargement: true })
          .jpeg({ quality: 74, mozjpeg: true }).toFile(tmp)
        renameSync(tmp, file)
      }
      if (/\.(jpg|jpeg)$/.test(name)) {
        console.log(`image ${brand}/${name}: ${(statSync(file).size / 1024).toFixed(0)} KB`)
      }
    }
  }
}

if (!process.argv.includes('--images-only')) encodeHeroes()
await optimizeImages()
console.log('media optimized')
