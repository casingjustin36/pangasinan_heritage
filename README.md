# Dalan Pangasinan

Project Title: The Pangasinan Heritage Digital Showcase (Dalan Pangasinan)
Student Name: Casing, Justin
Selected Framework: React + Next.js 14 (App Router), TypeScript, Tailwind CSS

Live Website:
[https://casingjustin36.github.io/pangasinan_heritage/](https://casingjustin36.github.io/pangasinan_heritage/)

Repository: https://github.com/casingjustin36/pangasinan_heritage

A heritage line map of Pangasinan. Eleven heritage places are stops on three lines, like a train map.
"Dalan" means road in the Pangasinan language.

| Line | Route | Stops |
| --- | --- | --- |
| **C** Coast Line | Bolinao → Alaminos | Cape Bolinao Lighthouse, St. James the Great Church, Hundred Islands, Alaminos Heritage Houses |
| **G** Gulf Line | Lingayen → Dagupan | Lingayen Gulf Landing, Provincial Capitol, Bangus Festival, Tondaligan Baywalk |
| **P** Pilgrim Line | San Carlos → Urdaneta | St. Dominic Basilica, Manaoag Basilica, Urdaneta Cathedral |

## Features

- Departure board hero listing the first stops of each line
- SVG line map: every station links to its stop page
- Stop explorer: filter by line, search by name, town or kind
- One pre-built page per stop with quick facts, a "before you go" tip and a route strip (you are here, previous / next)
- `/design-system/` page with every atom, molecule and organism (A0 to O6)
- `/credits/` page with the source and licence of every photo
- Mobile-first and accessible: 44 px tap targets, skip link, yellow focus outline, `aria-current` / `aria-pressed`, alt text on every photo

## Architecture

- **Static Site Generation:** `output: "export"` in `next.config.mjs`. `generateStaticParams()` builds one page per stop, so `next build` writes 15 HTML pages to `out/`.
- **Atomic Design:** `components/atoms` (7), `components/molecules` (6), `components/organisms` (6). Pages in `app/` only arrange organisms.
- **Design tokens:** `lib/tokens.ts` feeds `tailwind.config.ts`. One colour per line: coast `#0A64B0`, gulf `#B93D0B`, pilgrim `#6A2BC8`, plus ink and signal yellow.
- **Content:** `lib/stops.ts` holds every line and stop. Photos are in `public/images` as WebP at 480, 768 and 960 px.
- **Client components:** only `StopExplorer`, `SearchForm`, `HeaderNavigation` and a design-system demo. Everything else is sent as HTML.
- **Deployment:** GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes to GitHub Pages on every push to `main`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy to GitHub Pages

The site is generated as static pages (`output: "export"` in `next.config.mjs`) and deployed by
GitHub Actions (`.github/workflows/deploy.yml`):

1. Every push to `main` runs `npm ci` and `npm run build`, which writes the static site to `./out`.
2. `actions/configure-pages` gives the repository path (`/pangasinan_heritage`), so links and photos work under that folder.
3. `./out` is uploaded and published to https://casingjustin36.github.io/pangasinan_heritage/.

## Photo credits

All photos come from Wikimedia Commons. Authors and licences are listed on the `/credits/` page (`lib/credits.ts`).
