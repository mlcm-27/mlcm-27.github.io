import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://mlcm.science',
  base: process.env.MLCM_BASE || '/',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
})
