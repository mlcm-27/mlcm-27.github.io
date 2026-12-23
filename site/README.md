# MLCM-27

Astro static site. The editable source is in `src/`. The local review site at
http://127.0.0.1:52075/astro/ serves a snapshot of the build.

## Local development

Use Node 24 and npm. Install from the lockfile with `npm ci --ignore-scripts`,
then run `npm run dev` for a local server with live updates.

- `src/layouts/Site.astro` sets up metadata, theme initialization and navigation.
- `src/layouts/Interior.astro` controls all five secondary page headers.
- `src/site.ts` holds route labels and meeting details.
- `src/styles/site.css` defines the type scale, palette and common controls.
- `src/scripts/print.js` draws the interactive homepage.
- `src/pages/prints/[name].png.ts` builds the five secondary illustrations. CSS moves them subtly and `src/scripts/print-hover.js` handles pointer interaction. Reduced motion disables both effects.
- `src/pages/404.astro` builds the standalone error page at `404.html`.
- `src/fonts/` holds Latin WOFF2 subsets of Lato and Nimbus Sans Narrow.
  The corresponding copyright notices are in `public/fonts/`.
- The npm override pins the selector parser used by the SVG build tools to 8.1.0.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds `site/` and
publishes `dist/` to GitHub Pages at mlcm.science. The repository holds only
the source. `public/CNAME` carries the custom domain into the build.

`src/art/mark.svg` is the only drawing of the mark. `src/pages/favicon.svg.ts`
writes `favicon.svg` from it at build time.

## Static builds

Run `npm run build` for a site at the domain root and `npm run preview` to inspect it.
For the existing local comparison server, run
`MLCM_BASE=/astro npm run build` and copy the contents of `dist/` into
`../review/astro/`. That copy updates the local snapshot. Registration is closed.
