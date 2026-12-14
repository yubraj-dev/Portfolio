# Yubraj Chaudhary — Portfolio

Personal portfolio and public learning log built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **PP Mori**, and **Iconly** (`react-iconly`).

## Structure

- [`src/app/page.tsx`](src/app/page.tsx) — One-page developer card (`Hero`, `Currently building`, `Early projects`, `Links`)
- [`src/app/log/page.tsx`](src/app/log/page.tsx) — Public `/log` page with reverse-chronological updates
- [`src/components/GitHubContributions.tsx`](src/components/GitHubContributions.tsx) — Rolling last-year GitHub activity heatmap with static fallback and live refresh
- [`src/data/portfolio.ts`](src/data/portfolio.ts) — Typed content source for identity, `/now`, `/log`, projects, and links
- [`src/fonts/pp-mori`](src/fonts/pp-mori) — Local PP Mori OpenType font files

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Static Export

Configured with `output: "export"` in [`next.config.mjs`](next.config.mjs):

```bash
npm run build
```

Static output is written to `out/`.
