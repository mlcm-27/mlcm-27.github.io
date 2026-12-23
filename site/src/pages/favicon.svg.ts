import mark from '../art/mark.svg?raw'
import type { APIRoute } from 'astro'

// The header mark is the only drawing. The favicon is the same SVG as a
// standalone file, with the theme variables resolved to the light palette.
const colors: Record<string, string> = { '--hot': '#ff6843', '--print': '#211510' }

const icon = mark
  .replace(/<svg\b[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><title>MLCM-27</title>')
  .replace(/var\((--[\w-]+)\)/g, (use, name) => colors[name] ?? use)

if (icon.includes('var(')) throw new Error('favicon: mark.svg uses a color variable that favicon.svg.ts does not resolve')

export const GET: APIRoute = () => new Response(icon + '\n', { headers: { 'Content-Type': 'image/svg+xml' } })
