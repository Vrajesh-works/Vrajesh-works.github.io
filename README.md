# Vrajesh Nasit - Portfolio

Personal site of a software engineer who builds AI products with the user in mind. Live at https://vrajesh-works.github.io/.

## Stack

- [Vite](https://vite.dev/) + TypeScript, static multi-page output (`index.html`, `about.html`, `404.html`)
- [GSAP](https://gsap.com/) with ScrollTrigger and Draggable for motion, [Lenis](https://lenis.darkroom.engineering/) as the only smooth-scroll engine
- Self-hosted fonts via Fontsource: Funnel Display, Hanken Grotesk, JetBrains Mono, and Kalam for handwritten notes
- Icons from [Solar](https://icon-sets.iconify.design/solar/) (Iconify), inlined as an SVG sprite

## Develop

```sh
npm ci
npm run dev        # local dev server
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/ locally
```

Requires Node 20 or newer.

## Structure

```
index.html, about.html, 404.html   Pages (Vite entries)
src/styles/main.css                Design tokens and all styles
src/scripts/main.ts                Boot, Lenis, reveals, copy email, About shelf drag
src/scripts/halftone.ts            Hero portrait redrawn as pointer-reactive halftone dots
src/scripts/statement.ts           Scroll-scrubbed statement, words brighten in reading order
src/scripts/process.ts             Pinned five-step BindBench illustration (sample data)
src/scripts/play.ts                Toolkit pills: scroll scatter plus drag and spring home
src/scripts/split.ts               Accessible word splitting for heading reveals
src/data/agents-feed.ts            Contract for the planned agents feed (types only)
public/                            Images, robots.txt, sitemap.xml (copied as-is)
docs/AGENTS-FEED.md                Notes on the planned agents showcase
PRODUCT.md                         Product truth: audience, evidence, constraints
DESIGN.md                          Design system record
```

## Accessibility and motion

- All content is in the HTML and readable without JavaScript.
- `prefers-reduced-motion: reduce` skips Lenis and every timeline and renders final states. The halftone portrait draws once, statically, and the process stage becomes a list of steps beside the finished product.
- The hero photo is a real `<img>` with alt text; the halftone canvas is decorative and only hides the image once it has painted.
- Split headings keep their full text as the accessible name; the word spans are hidden from assistive technology.
- Skip link, visible focus ring, and keyboard-reachable controls throughout.

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml`, which builds and publishes `dist/` to GitHub Pages. Pull requests run `.github/workflows/ci.yml` (typecheck + build). In the repository settings, **Pages > Build and deployment > Source** must be set to **GitHub Actions**.

## Image provenance

All rasters in `public/img/` are the owner's own material:

- `bindbench.jpg`, `equity-terminal.jpg`, `sor-lab.jpg`: screenshots of the owner's own deployed projects. They are snapshots, not live data.
- `vrajesh-portrait.webp`: photograph of the owner, supplied by the owner.
- `vrajesh-headshot.jpg`: headshot of the owner, supplied by the owner.
- `vrajesh-cutout.webp`: the headshot with its background removed locally (rembg); it feeds the halftone hero.

Provenance is embedded in each file or kept in a `.json` sidecar next to it.
- `favicon.svg`: authored mark for this site.

## Planned

An agents showcase that shows which AI agents are working on which project right now. Nothing is shipped until a real feed exists. See [docs/AGENTS-FEED.md](docs/AGENTS-FEED.md).
