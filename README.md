# HS11 Transport Inc. — Marketing Site

A single-page marketing website for **HS11 Transport Inc.**, built around the tagline *"Dedication, Reliability and Commitment to Excellence."* The page opens with a full-screen looping video hero and scrolls through company, services, commitment, stats, and contact sections.

Built with Vite + React 18 + TypeScript + Tailwind CSS. Scaffolded from the `bolt-vite-react-ts` template.

## Tech stack

| Layer | Choice |
| --- | --- |
| Build tool | Vite 5 |
| UI | React 18 + TypeScript 5.5 |
| Styling | Tailwind CSS 3.4 (PostCSS + Autoprefixer) |
| Icons | `lucide-react` |
| Linting | ESLint 9 (flat config) + typescript-eslint |

## Getting started

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev       # dev server at http://localhost:5173
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check, then production build into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | `tsc --noEmit` against `tsconfig.app.json` |

## Project structure

```
projectHS11/
├── index.html              # HTML shell; page title and favicon
├── src/
│   ├── main.tsx            # React root, mounts <App /> in StrictMode
│   ├── App.tsx             # The entire page — every section lives here
│   └── index.css           # Tailwind directives only
├── public/
│   ├── _headers            # Cloudflare cache + security headers
│   ├── icons/              # logo.webp, favicon.png
│   └── media/              # hero.mp4/.webm (+ poster), service.jpeg
├── tailwind.config.js      # Default theme, no custom extensions
└── vite.config.ts          # React plugin; excludes lucide-react from prebundling
```

## Page sections

All markup lives in [src/App.tsx](src/App.tsx) as one `App` component — there is no router and no component splitting.

| Section | Anchor | Notes |
| --- | --- | --- |
| Navigation | — | Fixed, translucent dark bar; collapses to a hamburger menu below `md` |
| Hero | — | Full-viewport `hero.mp4`, autoplaying, looping, muted by default |
| About | `#about` | Two-column company blurb |
| Services | `#services` | `service.jpeg` alongside a services summary |
| Our Commitment | `#commitment` | Three cards: Reliability, Excellence, Dedication |
| Stats | — | 95% satisfaction · 100% commitment · 24/7 support |
| Contact | `#contact` | Closing call-to-action |
| Footer | — | Link columns and contact details |

### Interactive behavior

The component holds two pieces of state:

- `isMenuOpen` — toggles the mobile navigation drawer.
- `isMuted` — drives the hero video's mute button ([App.tsx:9-16](src/App.tsx#L9-L16)). The video starts muted so browsers allow autoplay; clicking **Unmute video** flips `muted` on the ref and re-triggers `play()`, with the resulting promise rejection swallowed.

## Design system

The palette is applied through Tailwind utilities directly rather than a custom theme:

- **Amber 500** (`#f59e0b`) — accent for headings, buttons, and icon tiles
- **Slate 800/900/950** — navigation, dark sections, and footer
- **White / slate-50** — light sections

Buttons share a common treatment: amber fill, slate-900 text, rounded corners, and a `hover:scale-105` lift on the two primary CTAs.

## Known gaps

- **Body copy is still generic template text.** Sections do not yet describe HS11's actual services, lanes or fleet. The stats (95% / 100% / 24/7) are unverified placeholders.
- **No social preview image.** Add an `og:image` with an absolute URL once the domain is known.
- **`a.html`** in the repo root is an unrelated scroll-effect experiment; it is not part of the build.
- **No tests, no CI.**

## Deployment (Cloudflare)

`npm run build` type-checks, then emits a static bundle to `dist/`. `public/_headers` sets caching and basic security headers (Cloudflare applies it automatically).

**Git-connected (recommended):** Cloudflare dashboard -> Workers & Pages -> Create -> Connect to Git -> pick this repo. Framework preset: Vite/None, build command `npm run build`, output directory `dist`. Every push to `main` redeploys.

**Direct upload:** `npx wrangler login` then `npx wrangler pages deploy dist --project-name hs11-transport`.
