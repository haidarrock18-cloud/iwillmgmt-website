// Regenerates the web media served from public/assets.
// Sources: raw-assets/site-public-originals (hero originals, reel clips, images).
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

// Reel clips: copied from the originals at native resolution (720 wide) with no re-encode,
// trimmed to 24s. `clip04_orig.mp4` is served as `clip04.mp4`.
const CLIPS = {
  graffitiart: ['clip01.mp4', 'clip02.mp4', 'clip03.mp4', 'clip04.mp4', 'clip05.mp4'],
  gloweventslb: ['clip01.mp4', 'clip02.mp4', 'clip03.mp4', 'clip04.mp4'],
  iwillhandpan: ['clip01.mp4', 'clip02.mp4', 'clip03.mp4', 'clip04_orig.mp4', 'clip05.mp4', 'clip06.mp4', 'clip07.mp4'],
}
const CLIP_SECONDS = 24

const FF = ffmpegPath
const ff = (args) => execFileSync(FF, ['-y', '-hide_banner', '-loglevel', 'error', ...args])

function encodeHeroes() {
  for (const [id, cfg] of Object.entries(HEROES)) {
    const src = join(origin, 'heroes', `${id}-hero.mp4`)
    if (!existsSync(src)) throw new Error(`Missing source: ${src}`)
    const dir = join(out, 'heroes')

    // Desktop: native 1080x608 (16:9) centre crop, high quality (the old CRF 30 was blocky).
    ff(['-ss', String(cfg.start), '-t', String(cfg.duration), '-i', src, '-an',
      '-vf', 'crop=1080:608',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-profile:v', 'high', '-level', '4.0',
      '-pix_fmt', 'yuv420p', '-g', '48', '-movflags', '+faststart',
      join(dir, `${id}-hero.mp4`)])

    // Mobile: 720x1280 portrait (was 480x854 at CRF 31, which looked pixelated on phones).
    ff(['-ss', String(cfg.start), '-t', String(cfg.duration), '-i', src, '-an',
      '-vf', 'scale=720:1280:flags=lanczos',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-profile:v', 'high', '-level', '4.0',
      '-maxrate', '2500k', '-bufsize', '5000k',
      '-pix_fmt', 'yuv420p', '-g', '48', '-movflags', '+faststart',
      join(dir, `${id}-hero-mobile.mp4`)])

    // Home card preview: 6s 960x540 loop (cards are ~370 CSS px wide, so 2x screens need ~740 px).
    ff(['-ss', String(cfg.previewStart), '-t', String(cfg.previewDuration), '-i', src, '-an',
      '-vf', 'crop=1080:608,scale=960:540:flags=lanczos',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-profile:v', 'high', '-level', '4.0',
      '-maxrate', '1400k', '-bufsize', '2800k',
      '-pix_fmt', 'yuv420p', '-g', '48', '-movflags', '+faststart',
      join(dir, `${id}-preview.mp4`)])

    // Posters: frame from the start of each loop, at the matching resolution.
    ff(['-ss', String(cfg.start + 0.5), '-i', src, '-frames:v', '1',
      '-vf', 'crop=1080:608', '-q:v', '3', join(dir, `${id}-poster.jpg`)])
    ff(['-ss', String(cfg.start + 0.5), '-i', src, '-frames:v', '1',
      '-vf', 'scale=720:1280:flags=lanczos', '-q:v', '4', join(dir, `${id}-poster-mobile.jpg`)])
    console.log(`heroes ${id}: done`)
  }
}

function encodeClips() {
  for (const [id, names] of Object.entries(CLIPS)) {
    const dir = join(out, id)
    for (const name of names) {
      const src = join(origin, id, name)
      if (!existsSync(src)) throw new Error(`Missing source: ${src}`)
      const dst = join(dir, name.replace(/^clip(\d+)_orig\.mp4$/, 'clip$1.mp4'))

      // Stream copy keeps the original pixels and bitrate; only the length is trimmed.
      ff(['-i', src, '-t', String(CLIP_SECONDS), '-map', '0:v:0', '-an', '-c', 'copy',
        '-movflags', '+faststart', dst])

      // Poster: frame at 1s at full clip width (720px) instead of the old 360px still.
      const poster = dst.replace(/\.mp4$/, '.jpg')
      ff(['-ss', '1', '-i', src, '-frames:v', '1',
        '-vf', 'scale=720:-2:flags=lanczos', '-q:v', '4', poster])
      console.log(`clip ${id}/${name}: ${(statSync(dst).size / 1024).toFixed(0)} KB`)
    }
  }
}

async function optimizeImages() {
  for (const brand of ['graffitiart', 'gloweventslb', 'iwillhandpan']) {
    const dir = join(out, brand)
    for (const name of readdirSync(dir)) {
      const file = join(dir, name)
      // Reel stills: 900px -> 600px wide (shown at 300 CSS px max).
      if (/^img\d+\.jpg$/.test(name)) {
        const meta = await sharp(file).metadata()
        if ((meta.width ?? 0) > 600) {
          const tmp = `${file}.tmp`
          await sharp(file).resize({ width: 600, withoutEnlargement: true })
            .jpeg({ quality: 78, mozjpeg: true }).toFile(tmp)
          renameSync(tmp, file)
        }
      }
      if (/\\.(jpg|jpeg)$/.test(name)) {
        console.log(`image ${brand}/${name}: ${(statSync(file).size / 1024).toFixed(0)} KB`)
      }
    }
  }
}

if (!process.argv.includes('--images-only')) {
  encodeHeroes()
  encodeClips()
}
await optimizeImages()
console.log('media optimized')
