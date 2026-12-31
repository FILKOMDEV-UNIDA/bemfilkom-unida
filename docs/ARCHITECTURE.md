# Architecture & Folder Structure — BEM FILKOM UNIDA

This document is the reference for the whole team. Read it before adding files.

---

## 1. Overview

The BEM FILKOM UNIDA website runs on **TanStack Start** — a **full-stack React** framework (SSR plus
client-side navigation in a single project, not a plain SPA). Page content (navbar, footer, page body)
is rendered on the server first and then hydrated in the browser, so it loads fast and is search-engine
friendly.

All application code lives in the **project root** (there is no `src/` directory).

---

## 2. Tech Stack

| Layer | Technology | Version | Role |
| --- | --- | --- | --- |
| Runtime & package manager | [Bun](https://bun.sh) | 1.3 | Runs the dev server, builds, installs dependencies |
| Framework | [TanStack Start](https://tanstack.com/start) | 1.168 | SSR, routing, server functions, Nitro server |
| UI | [React](https://react.dev) | 19.2 | UI components |
| Routing | [TanStack Router](https://tanstack.com/router) | 1.170 | File-based routing, type-safe `Link` |
| Styling | [Tailwind CSS](https://tailwindcss.com) | 4.1 | Utility-first CSS, no per-component CSS files |
| Animation | [Motion](https://motion.dev) (`motion/react`) | 15 | Navbar indicator, dropdowns, hover states |
| 3D | [Three.js](https://threejs.org) | 0.187 | Isometric cube background on the Home hero (desktop only, lazy-loaded) |
| Icons | `react-icons`, `@tabler/icons-react`, `lucide-react` | 5.7 / 3.56 / 1.96 | UI icons (theme toggler, coverflow arrows, section glyphs) |
| Bundler | [Vite](https://vite.dev) | 8 | Dev server and build |
| Language | [TypeScript](https://typescriptlang.org) | 6.0 | Strict mode, everything typed |
| Deployment | [Vercel](https://vercel.com) via Nitro (`preset: 'vercel'`) | — | Production builds from Git to `.vercel/output/` |

Code style: **TypeScript strict**, no semicolons at end of line, 2-space indent, single quotes, no comments in source files.

---

## 3. Folder Structure

```
.
├── routes/                    # EVERY page is a route
│   ├── __root.tsx             # Global layout: <head>, theme init script, NavbarHeader, <main>, Footer
│   ├── index.tsx              # /          Home
│   ├── about.tsx              # /about layout (<Outlet />), no nav entry of its own
│   ├── about/
│   │   ├── index.tsx          # /about     About (Hero + Structure)
│   │   └── $slug.tsx          # /about/<slug>  Division proker page, no nav entry
│   ├── events.tsx             # /events    Event agenda (not in navbar)
│   ├── articles/
│   │   └── $slug.tsx          # /articles/<slug>  Report or announcement detail
│   ├── project.tsx            # /project   Project showcase (Coverflow + submission CTA)
│   └── contact.tsx            # /contact   Contact
│
├── components/                # Reusable React components
│   ├── layout/                # Frame components: navbar, footer
│   │   ├── NavbarHeader.tsx   # <NavbarHeader /> + <NavLinks /> (also used by Footer)
│   │   └── Footer.tsx         # <Footer />
│   ├── ui/                    # Generic components with no BEM context
│   │   ├── resizable-navbar.tsx        # Navbar, NavBody, MobileNav, MobileNavMenu, MobileNavToggle
│   │   ├── animated-theme-toggler.tsx  # View Transition dark/light toggle
│   │   ├── background-cubes-grid.tsx   # Lazy Three.js hero background
│   │   ├── coverflow-carousel.tsx      # 3D coverflow used by /project
│   │   └── chip.tsx
│   ├── proker/
│   │   └── Proker.tsx         # Shared division proker view (accordion + members), used on /about/$slug
│   ├── MemberCard.tsx         # Shared member card, used by Proker and About Structure
│   ├── icons.tsx              # Shared inline SVG icons
│   └── sections/              # Page sections, one folder per page
│       ├── home/              # Sections for routes/index.tsx
│       │   ├── Hero.tsx       # Headline + lazy BackgroundCubesGrid
│       │   ├── InfoStrip.tsx  # Marquee of focus areas
│       │   ├── About.tsx      # Intro, CountUp stat cards (sticky stack on mobile), photo
│       │   ├── Programs.tsx   # Horizontal program showcase
│       │   ├── Timeline.tsx   # "Our - Programs." heading + calendar
│       │   ├── VisionMission.tsx  # Vision card + numbered Mission list (scroll reveal on mobile)
│       │   └── News.tsx
│       ├── about/             # Sections for routes/about/index.tsx and routes/about/$slug.tsx
│       │   ├── Hero.tsx
│       │   └── Structure.tsx  # BPH + division sections; "lihat proker mereka" links to /about/$slug
│       ├── events/            # Sections for routes/events.tsx
│       │   ├── Intro.tsx      # "Events." hero
│       │   ├── EventList.tsx  # Status/category filters, featured event, month-grouped agenda
│       │   └── EventCard.tsx  # Featured photo card and agenda row (article link only when content exists)
│       ├── project/           # Sections for routes/project.tsx
│       │   ├── Intro.tsx      # Full-viewport hero + CoverflowCarousel
│       │   └── Submit.tsx     # English submission CTA + QR code placeholder
│       └── contact/           # Sections for routes/contact.tsx
│           ├── Intro.tsx
│           ├── ContactForm.tsx
│           └── ContactMethods.tsx
│
├── data/                      # Content and static data (kept out of components)
│   ├── about.ts               # BPH + divisions (id = slug) behind /about/<slug>, with per-division programs
│   ├── divisions.ts           # Legacy division list, not routed
│   ├── home.ts                # hero, focusAreas, about, stats, programs, visionMission, news
│   ├── events.ts              # Event list derived from data/about.ts; `image` is optional
│   ├── eventsPage.ts          # Copy for the /events page
│   ├── articles.ts            # Reports and news, single source; getArticleSlugForEvent maps event code to article
│   ├── project.ts             # projectPageCopy + projectSlides (CoverflowSlide[])
│   ├── contact.ts             # Contact intro, methods, form fields
│   ├── social.ts              # socialLinks (GitHub, LinkedIn, Instagram, TikTok)
│   └── nav.ts                 # NavItem type + the four navbar/footer links
│
├── hooks/                     # Custom React hooks shared across pages
├── lib/                       # Pure utility functions (formatEventDate, calendar, copyright, cn)
├── public/                    # Static assets
│   ├── fonts/                 # Self-hosted woff2 (Clash Display 500/600/700, Plus Jakarta Sans variable)
│   ├── project/               # Real project screenshots (wemovies-ai.png, absendulu-project.png, ldkm-26.png)
│   └── images/                # home/ (icons/ holds 128px chip thumbnails), about/, contact/
│
├── router.tsx                 # Router setup and createRouter types
├── routeTree.gen.ts           # GENERATED — never edit by hand
├── styles.css                 # Tailwind import, @font-face, @theme tokens, keyframes, mobile scroll effects
├── vite.config.ts             # Plugins: TanStack Start, Tailwind, Nitro (Vercel)
├── tsr.config.json            # File-based router config
├── tsconfig.json              # TypeScript + path aliases
└── package.json               # Scripts and dependencies
```

### Where does code go?

| Folder | Holds | Do not put here |
| --- | --- | --- |
| `routes/` | One file per page, containing **only** composition: `<Intro />`, `<Submit />` | Long logic/JS, hardcoded data |
| `components/layout/` | Components that wrap the whole site | Page content |
| `components/ui/` | Generic components with no BEM context (button, card, input) | Page-specific copy |
| `components/sections/` | Page sections, filed under a folder named after the page (`sections/about/` → `/about`) | Sections used by more than one page — those go straight in `components/` |
| `data/` | Copy, division list, contacts, member names, project slides | Objects used by a single component |
| `lib/` | Pure functions without React (`slugify`, `formatDate`) | Hooks (those go in `hooks/`) |
| `public/` | Images, logo, fonts, `.txt` files | JS/TS modules |

> **Rule:** if a component or data set is reused by other pages → extract it into `components/` or `data/`.
> Used by one page only → it goes in that page's folder under `components/sections/<page>/`.

### One folder per page (team split)

Each page owns a folder so several people can build pages at the same time without touching the same files:

```
components/sections/about/Intro.tsx      ← one person's work
components/sections/about/Vision.tsx
components/sections/about/Structure.tsx
```

The route file stays pure composition and never grows past a list of section imports:

```tsx
// routes/project.tsx
import { createFileRoute } from '@tanstack/react-router'
import { Intro } from '../components/sections/project/Intro'
import { Submit } from '../components/sections/project/Submit'

export const Route = createFileRoute('/project')({
  component: Project,
})

function Project() {
  return (
    <>
      <Intro />
      <Submit />
    </>
  )
}
```

Consequences:
- Adding a section = one new file in the page folder plus one import line in the route file. Merge conflicts on a
  page stay inside that import block.
- Folder name always matches the page's URL segment — rename both together.
- A section two pages both need does not belong in a page folder; move it up into `components/ui/` or
  `components/layout/`.

---

## 4. Runtime Architecture

```mermaid
flowchart TD
    A[Browser /] -->|HTTP GET| B[Nitro Server<br/>SSR]
    B --> C[TanStack Router<br/>routeTree.gen.ts]
    C --> D[routes/__root.tsx<br/>shellComponent]
    D --> E[NavbarHeader + Footer]
    D --> F[routes/index.tsx<br/>component Home]
    B -->|HTML + data| A
    A -->|click Link| G[Client-side nav<br/>Router Loader]
    G -->|render without reload| F
    G --> C
```

1. A request hits the **Nitro server** (Nitro is also what serves the dev server on `bun run dev`).
2. The router picks a route file from `routeTree.gen.ts` (generated by `tsr generate`).
3. `routes/__root.tsx` (`shellComponent`) renders the HTML frame: `<head>`, theme init script, navbar, `<main>{children}</main>`, footer.
4. The page component renders inside `<main>`.
5. Once the page is live, navigation through `<Link>` happens **in the browser** — no full reload, only the
   route payload is fetched (`defaultPreload: 'intent'` in `router.tsx` = fetch while the pointer hovers a link).

Practical consequences:
- Pages without server data can stay stateless; when you need live data (e.g. events from an API or DB),
  use a **server function** (`createServerFn`) in the route file or in `data/` — the component itself stays unchanged.
- The layout is never repeated per page — change `__root.tsx` once and every page follows.

---

## 5. Routing

Files in `routes/` become URLs automatically:

| File | URL |
| --- | --- |
| `routes/index.tsx` | `/` |
| `routes/about.tsx` | `/about` layout (`<Outlet />`) |
| `routes/about/index.tsx` | `/about` |
| `routes/about/$slug.tsx` | `/about/human-resource` — one file for every division's proker page, slug comes from `data/about.ts` |
| `routes/events.tsx` | `/events` — Event agenda (filters + featured event + month-grouped list), no nav entry |
| `routes/project.tsx` | `/project` — Student project showcase + submission CTA |
| `routes/articles/$slug.tsx` | `/articles/<slug>` — Report or announcement detail, reached from Home Programs, News, and agenda rows that have content |
| `routes/contact.tsx` | `/contact` |

Static segments (no `$`) win over dynamic ones (`$slug`). Always navigate with the `Link` component, **never**
`<a href>` — a plain anchor forces a full reload and kills client-side navigation. External project links
(GitHub, live website) legitimately use `<a href target="_blank" rel="noopener noreferrer">`.

`data/nav.ts` holds **four** menu entries (`/`, `/about`, `/project`, `/contact`); navbar and footer both read
from it. `/events`, the division proker pages (from "lihat proker mereka" buttons on `/about`), and article
pages (from Home Programs and News cards, and agenda rows with content) are reached without a nav entry.
`data/articles.ts` is the single source for reports and news: `report` items derive from `programs.items` in
`data/home.ts`, `news` items derive from scheduled events in `data/events.ts`.

### One route, many pages: `$slug`

Adding a division must not mean adding a route file. `/about/<slug>` is a single child route of the `/about`
layout (`routes/about.tsx` renders `<Outlet />`; `routes/about/index.tsx` is the `/about` page itself, so
clicking a division stays under `/about`). The list lives in `data/about.ts` — `BPH` plus `DIVISIONS`, where
each section's `id` is its slug and each section carries its own `programs` (title, plus optional description,
background and goals):

```ts
export type Division = { id: string, titleLines: string[], description: string, members: Member[], programs: Program[] }
```

`components/sections/about/Structure.tsx` links every section to `<Link to="/about/$slug" params={{ slug: division.id }} />`;
`routes/about/$slug.tsx` looks the slug up in `[BPH, ...DIVISIONS]` and renders
`components/proker/Proker.tsx`. Adding, renaming or removing a division is then a `data/about.ts` edit —
no new file, no `routeTree.gen.ts` regeneration. An unknown slug renders the "not found" branch instead of
crashing. Filling in another division's proker list is also just `programs` data — divisions without programs
render the hero and members sections only.

Use `$slug` only when the pages are the same shape with different content. A genuinely different layout is its
own route file.

### Adding a new page

Create the route file and a section folder named after the page:

```bash
touch routes/program.tsx
mkdir -p components/sections/program
```

```tsx
// routes/program.tsx
import { createFileRoute } from '@tanstack/react-router'
import { Intro } from '../components/sections/program/Intro'

export const Route = createFileRoute('/program')({
  component: Program,
})

function Program() {
  return <Intro />
}
```

If the page belongs in the menu, add `{ to: '/program', label: 'Program' }` to `data/nav.ts` — navbar **and**
footer update together because both read from that single source. A page reached only from a card on another
page (`/about/$slug`) gets no nav entry. `routeTree.gen.ts` is regenerated automatically by the dev server, or
manually with `bun run generate-routes`.

---

## 6. Critical Configuration (don't change without understanding)

Running without a `src/` directory needs the three settings below. Reverting any one of them breaks the build
with `Could not resolve entry for router entry: router in .../src`.

| File | Setting | Why |
| --- | --- | --- |
| `vite.config.ts` | `tanstackStart({ srcDirectory: '.' })`, `resolve: { tsconfigPaths: true }` | Entries, routes, and `@/*` aliases live in the root, not `src/` |
| `vite.config.ts` | `nitro({ preset: 'vercel' })` | Production build target is Vercel (`.vercel/output/`), not a Node server |
| `tsr.config.json` | `routesDirectory: "./routes"`, `generatedRouteTree: "./routeTree.gen.ts"` | Tells `tsr generate` where the route tree goes |
| `tsconfig.json` + `package.json` | `"#/*": ["./*"]` and `"@/*": ["./*"]` | Import aliases for types and runtime resolution |

`routeTree.gen.ts` is generated output. **Never edit or commit it manually** — manual edits are lost whenever
routes change.

---

## 7. Commands (package.json)

```bash
bun install              # install dependencies
bun run dev              # dev server + HMR → http://localhost:3000
bun run build            # production build → .vercel/output/ (Vercel/Nitro)
bun run preview          # Wrangler dev (legacy, unused in production)
bun run deploy           # Wrangler deploy (legacy, unused in production)
bun test                 # unit tests (Bun's built-in runner)
bun run generate-routes  # regenerate routeTree.gen.ts manually

bunx tsc --noEmit        # type check (run before pushing)
```

GitHub Actions (`.github/workflows/ci.yml`) runs `bunx tsc --noEmit`, `bun test`, and `bun run build` on every
push and pull request to `main` and `develop`. Production deploys to **Vercel** from Git on `main`; `develop`
is CI-only. See `README.md` for the branch model.

### Testing

- Runner: **`bun test`** — Bun's built-in runner, no test framework installed. `import { test, expect } from 'bun:test'`.
- Tests sit next to the code they cover: `data/nav.test.ts` covers `data/nav.ts`,
  `components/sections/events/EventList.test.ts` covers `EventList.tsx`. Same folder, same basename, `.test.ts`.
- Test **behaviour, not markup**: assert on data, pure functions, and invariants (a nav link must point at a
  route file that exists). Snapshotting JSX is discouraged — it breaks on every copy tweak.
- CI runs `bun test` and fails the build on red. Run it locally before pushing.

```ts
// data/nav.test.ts
import { describe, expect, test } from 'bun:test'
import { nav } from './nav'

describe('nav', () => {
  test('targets are unique', () => {
    expect(new Set(nav.map((link) => link.to)).size).toBe(nav.length)
  })
})
```

- Component and interaction tests run on `@happy-dom/global-registrator` with `react-dom/client` and `act` —
  no testing library. Register the DOM before importing `react-dom/client` (dynamic import after registration).

---

## 8. Good to Know

- **Deployment target is Vercel** (`nitro({ preset: 'vercel' })` in `vite.config.ts`), building to `.vercel/output/`.
  `bun run preview` and `bun run deploy` still call Wrangler and are legacy; release through the Vercel Git
  integration on `main`.
- **TanStack Devtools** (bottom-right corner) only appears in `bun run dev`. No need to guard it with
  `if (import.meta.env.DEV)` — it is handled automatically.
- **Fonts are self-hosted** in `public/fonts/` and declared via `@font-face` in `styles.css` (Clash Display
  500/600/700 and Plus Jakarta Sans 400–800 variable latin). No external font CSS or preconnect — keeps the
  critical render path short. Keep requested weights minimal.
- **Theme toggle** (`components/ui/animated-theme-toggler.tsx`) uses the View Transition API with two paths:
  a delayed circular reveal on desktop (`data-magicui-theme-vt="active"`, 620 ms + 90 ms delay, ease-in-out)
  and a 320 ms crossfade on mobile (`"fade"`), disabled under `prefers-reduced-motion`. Dark mode is the
  default, set before hydration by an inline script in `routes/__root.tsx` reading `localStorage.theme`.
  Both `:root` (light) and `.dark` theme tokens live at the bottom of `styles.css`.
- **Navbar** (`components/layout/NavbarHeader.tsx` + `components/ui/resizable-navbar.tsx`): desktop uses
  `NavBody` with a spring-driven active pill (`NavLinks`); mobile uses a full-width `MobileNav` with logo,
  theme toggle, and a hamburger (`MobileNavToggle`) opening a dropdown (`MobileNavMenu`, Escape closes it).
- **Mobile Home scroll UX** uses native CSS only, no extra JS/RAF:
  - `components/sections/home/About.tsx` stat cards are **sticky-stacked** below 640 px via `.stat-stack`
    and a `--i` CSS variable (each card's `top` and `z-index` increase, so cards stack one by one on scroll).
    Hover decoration (ellipse + dark color shift) is always active on mobile and hover-only from `sm` up.
  - `components/sections/home/VisionMission.tsx` mission rows use `.mission-reveal` (`animation-timeline:
    view()`) below 768 px, gated by `@supports` and `prefers-reduced-motion: no-preference`.
- **Performance budget**: `BackgroundCubesGrid` (Three.js) is `lazy()`-loaded and only mounted on desktop
  fine pointers (`(min-width: 768px) and (pointer: fine)`), with `SIM_HZ = 30` and `idleRipples = false` so
  the simulation settles and stops when idle. Chip icons in `data/home.ts` point at small thumbnails in
  `public/images/home/icons/`; full-resolution originals remain for the `/project` coverflow. `styles.css`
  holds `@keyframes` (`marquee`, `program-scroll`, `theme-fade-in/out`, `mission-reveal`) plus the view-transition
  rules. No new CSS files — component styles are utility classes in JSX; when a custom class is needed, add it
  to `styles.css`.
- **Project showcase** (`/project`, branch `project/showcase-updates`): `data/project.ts` is the single source
  for `projectPageCopy` and `projectSlides`. Each `CoverflowSlide` supports `src`, `alt`, `title`, `subtitle`,
  optional `fit: 'contain'` (for wide screenshots so they are not cropped in the 16:10 cards), `github`, and
  `web`. Screenshots live in `public/project/`; add a new entry to `projectSlides` to update the showcase.
  `components/sections/project/Submit.tsx` has an English submission CTA and an honest QR placeholder waiting
  for the real Google Form URL / QR asset.
- **Events no longer ship local photos**: `public/events/` was removed. `Event.image` and `Article.image` are
  optional; `FeaturedEventCard` and `routes/articles/$slug.tsx` guard `<img>` rendering so missing images do
  not break the layout.
- **Server and client share one bundle.** Code that runs on the server (server functions, `process.env` access)
  must never reach the browser. Never put secrets or `.env` values directly in a component — go through a
  server function.
- `.output/`, `.tanstack/`, `.vercel/`, and `node_modules/` are in `.gitignore`.
- **Codebase convention: no comments in source files.** Explain intent in `docs/ARCHITECTURE.md` or in the PR
  description instead.
