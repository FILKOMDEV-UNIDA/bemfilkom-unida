<div align="center">

<img alt="BEM FILKOM UNIDA Logo" src="public/logo-bem.webp" width="180" height="auto">

# BEM FILKOM UNIDA

**Badan Eksekutif Mahasiswa Fakultas Ilmu Komputer** · *Universitas Djuanda*

> The official website of BEM FILKOM UNIDA — Kabinet Ekakarsa. "Satu Karsa, Berjuta Asa."

[GitHub](https://github.com/FILKOMDEV-UNIDA/bemfilkom-unida.git) · [Issues](https://github.com/BEM-FILKOM-Universitas-Djuanda/bemfilkom-unida/issues) · [Architecture](./docs/ARCHITECTURE.md)

</div>

The BEM FILKOM UNIDA website is a full-stack SSR site built with **TanStack Start** and **React 19**, styled with **Tailwind CSS v4**, running on **Bun**, and deployed to **Vercel**.

---

## Highlights

- **SSR + file-based routing** with TanStack Start (server functions, loaders, API routes)
- **Interactive hero** with a WebGL background cubes grid, animated navbar, and marquee info strip
- **Typed content layer** — all copy and data live in `data/`, components stay presentational
- **Live organisation data** — 5 divisions, 38 members, and 21 programs in `data/about.ts`; events are derived from programs in `data/events.ts`
- **Vercel deployment** via Nitro (`preset: 'vercel'`), with GitHub Actions CI

---

## Tech Stack

| Layer | Stack |
|---|---|
| Framework | TanStack Start (SSR), React 19, TypeScript |
| Styling | Tailwind CSS v4, Motion, Three.js |
| Runtime | Bun |
| Deployment | Vercel (Nitro `vercel` preset), GitHub Actions CI |

---

## Project Structure

```text
bemfilkom-unida/
├── routes/            # File-based routes (one file per page)
├── components/
│   ├── layout/        # Navbar, footer
│   ├── sections/      # Per-page sections (home/, about/, events/, ...)
│   ├── proker/        # Program cards used on about
│   ├── MemberCard.tsx # Member card (role + year)
│   └── ui/            # Reusable UI (navbar, chips, cubes grid)
├── data/              # Static content (about, events, eventsPage, home, nav, ...)
├── lib/               # Pure helpers (cn, formatEventDate)
├── docs/              # Architecture notes
└── public/            # Static assets (logo, about photos, event images)
```

- `data/about.ts` is the source of truth for divisions, members, and programs.
- `data/events.ts` derives events from `data/about.ts` (`eventMeta` holds dates, codes, and images).
- `data/eventsPage.ts` holds the events page copy; `lib/formatEventDate.ts` formats dates for the UI.

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for folder conventions and routing rules.

---

## Getting Started

Requirements: [Bun](https://bun.sh) 1.3+ and Git.

```bash
git clone https://github.com/BEM-FILKOM-Universitas-Djuanda/bemfilkom-unida.git
cd bemfilkom-unida
bun install
bun run dev   # http://localhost:3000
```

---

## Scripts

| Command | Description |
|---|---|
| `bun run dev` | Dev server with HMR on port 3000 |
| `bun run build` | Production build → `.vercel/output/` |
| `bun run preview` | Run the built output locally (`wrangler dev`) |
| `bun run deploy` | Deploy via Wrangler (legacy; production deploys to Vercel from Git) |
| `bun run generate-routes` | Regenerate `routeTree.gen.ts` |
| `bun test` | Unit tests |
| `bunx tsc --noEmit` | Type check |

Before pushing, run `bunx tsc --noEmit && bun test && bun run build` — all three must pass.

---

## For AI Agents

Read this section and [`AGENTS.md`](./AGENTS.md) before editing. Key points:

- **No `src/`**: source lives in the project root. Keep page routes as thin composition files; put page sections in `components/sections/<page>/`.
- **Content lives in `data/`**: update `data/about.ts` first when organisation data changes. Events, event counts, and home stats derive from it.
- **Conventions**: no comments in source files, all prose in English, no semicolons, 2-space indent, single quotes, Tailwind utility classes only.
- **UI behaviour**: `/events` shows a featured card and a month-grouped agenda with status/category filters; events with real content link to `/articles/$slug`. Event dates render on one line (`15 SEP`).
- **Status mapping**: raw `Belum Dimulai` → `planned`, `Sedang Berjalan` → `upcoming`, `Selesai` → `completed`.
- **Tests**: colocated `*.test.ts` files run with Bun; add or update tests alongside behaviour changes.
- **Do not edit** `routeTree.gen.ts` or push directly to `main`; work on `develop`.
- **Verify** with `bunx tsc --noEmit && bun test && bun run build`.

---

## Deployment

Production deploys to **Vercel** via the Git integration: pushing to `main` triggers a build from `.vercel/output/` (Nitro `preset: 'vercel'` in `vite.config.ts`). GitHub Actions (`.github/workflows/ci.yml`) runs type check, tests, and build on pushes and PRs to `main` and `develop`.

- `develop` — day-to-day work, CI only
- `main` — production; Vercel builds and deploys from Git

The `preview` and `deploy` npm scripts still target Wrangler and are legacy; use the Vercel Git flow for releases.

---

## License

© BEM FILKOM UNIDA, Universitas Djuanda.
