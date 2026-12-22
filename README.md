<div align="center">

<img alt="BEM FILKOM UNIDA Logo" src="public/logo-bem.webp" width="180" height="auto">

# BEM FILKOM UNIDA

**Badan Eksekutif Mahasiswa Fakultas Ilmu Komputer** · *Universitas Djuanda*

> The official website of BEM FILKOM UNIDA — Kabinet Ekakarsa. "Satu Karsa, Berjuta Asa."

[GitHub](https://github.com/BEM-FILKOM-Universitas-Djuanda/bemfilkom-unida) · [Issues](https://github.com/BEM-FILKOM-Universitas-Djuanda/bemfilkom-unida/issues) · [Architecture](./docs/ARCHITECTURE.md)

</div>

The BEM FILKOM UNIDA website is a full-stack SSR site built with **TanStack Start** and **React 19**, styled with **Tailwind CSS v4**, running on **Bun**, and deployed to **Cloudflare Workers**.

---

## Highlights

- **SSR + file-based routing** with TanStack Start (server functions, loaders, API routes)
- **Interactive hero** with a WebGL background cubes grid, animated navbar, and marquee info strip
- **Typed content layer** — all copy and data live in `data/`, components stay presentational
- **Live organisation data** — 5 divisions, 38 members, and 21 programs in `data/about.ts`; events are derived from programs in `data/events.ts`
- **Cloudflare Workers deployment** via Nitro, with GitHub Actions CI/CD

---

## Tech Stack

| Layer | Stack |
|---|---|
| Framework | TanStack Start (SSR), React 19, TypeScript |
| Styling | Tailwind CSS v4, Motion, Three.js |
| Runtime | Bun |
| Deployment | Cloudflare Workers (Nitro), GitHub Actions |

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
| `bun run build` | Production build → Cloudflare Worker in `.output/` |
| `bun run preview` | Run the built worker locally |
| `bun run deploy` | Deploy to Cloudflare Workers |
| `bun test` | Unit tests |
| `bunx tsc --noEmit` | Type check |

Before pushing, run `bunx tsc --noEmit && bun test && bun run build` — all three must pass.

---

## For AI Agents

Read this section and [`AGENTS.md`](./AGENTS.md) before editing. Key points:

- **No `src/`**: source lives in the project root. Keep page routes as thin composition files; put page sections in `components/sections/<page>/`.
- **Content lives in `data/`**: update `data/about.ts` first when organisation data changes. Events, event counts, and home stats derive from it.
- **Conventions**: no comments in source files, all prose in English, no semicolons, 2-space indent, single quotes, Tailwind utility classes only.
- **UI behaviour**: event cards show a short `brief`; full description and metadata appear in `EventDetailDialog`. Event dates are displayed as a large day with stacked month lines (`des` / `em` / `ber`).
- **Status mapping**: raw `Belum Dimulai` → `planned`, `Sedang Berjalan` → `upcoming`, `Selesai` → `completed`.
- **Tests**: colocated `*.test.ts` files run with Bun; add or update tests alongside behaviour changes.
- **Do not edit** `routeTree.gen.ts` or push directly to `main`; work on `develop`.
- **Verify** with `bunx tsc --noEmit && bun test && bun run build`.

---

## Deployment

Deploys go to **Cloudflare Workers** (worker name `bemfilkom-unida`, config in `wrangler.jsonc`).

- `develop` — day-to-day work, never deploys
- `main` — production; a push triggers the deploy workflow

---

## License

© BEM FILKOM UNIDA, Universitas Djuanda.
