import sharp from 'sharp'
import { dotRadius, printStep as step } from '../../scripts/screen'
import type { APIRoute } from 'astro'

const sources = import.meta.glob<string>(['../../art/prints/*.svg', '../../art/register.svg', '../../art/travel.svg'], {
  eager: true, query: '?raw', import: 'default',
})

export function getStaticPaths() {
  return Object.entries(sources).map(([path, svg]) => ({
    params: { name: path.split('/').pop()!.slice(0, -4) }, props: { svg }
  }))
}

// Sample a grayscale drawing once at build time. Store only ink coverage so
// both themes share a single transparent mask without a client-side renderer.
export const GET: APIRoute = async ({ props, params }) => {
  // The smaller letters on the conference badge need a finer screen.
  const grid = params.name === 'register' ? 168 : 120
  const width = grid * step
  const tone = await sharp(Buffer.from(props.svg), {density: 288})
    .flatten({background: 'white'}).resize(grid, grid).greyscale().raw().toBuffer()
  const alpha = new Uint8Array(width * width)
  for (let y = 1; y < grid; y++) {
    for (let x = 1 + (y & 1); x < grid; x += 2) {
      const shade = 1 - tone[y * grid + x] / 255
      if (shade < .025) continue
      const radius = step * dotRadius(shade)
      const limit = Math.ceil(radius)
      for (let j = -limit; j <= limit; j++) {
        for (let i = -limit; i <= limit; i++) {
          const px = x * step + i, py = y * step + j
          if (px < 0 || py < 0 || px >= width || py >= width) continue
          const index = py * width + px
          const coverage = Math.min(1, radius + .5 - Math.hypot(i,j))
          if (coverage > 0) alpha[index] = Math.max(alpha[index], Math.round(255 * coverage))
        }
      }
    }
  }
  const png = await sharp({ create: { width, height: width, channels: 3, background: 'black' } })
    .joinChannel(alpha, {raw: {width, height: width, channels: 1}})
    .png({palette: true, colours: 32, dither: 0}).toBuffer()
  return new Response(new Uint8Array(png), {headers: {'Content-Type':'image/png'}})
}
