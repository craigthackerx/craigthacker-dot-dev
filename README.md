# craigthacker.dev

Source for [craigthacker.dev](https://craigthacker.dev) — my personal engineering site covering who I am, what I work on, and the projects I care about.

[![Build and Deploy](https://github.com/craigthackerx/craigthacker-dot-dev/actions/workflows/nextjs.yml/badge.svg?branch=main)](https://github.com/craigthackerx/craigthacker-dot-dev/actions/workflows/nextjs.yml)
[![CodeQL](https://github.com/craigthackerx/craigthacker-dot-dev/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/craigthackerx/craigthacker-dot-dev/actions/workflows/codeql.yml)
[![Last deployment](https://img.shields.io/github/deployments/craigthackerx/craigthacker-dot-dev/github-pages?label=last%20deployment&logo=github)](https://github.com/craigthackerx/craigthacker-dot-dev/deployments/github-pages)
[![Live site](https://img.shields.io/website?url=https%3A%2F%2Fcraigthacker.dev&label=craigthacker.dev)](https://craigthacker.dev)

## Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, static export) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Hosting | GitHub Pages via GitHub Actions |
| Theme | Dark/light via `next-themes` |
| Icons | [Lucide React](https://lucide.dev) |

## Project structure

```
app/                  # Next.js App Router pages
  memes/              # Memes gallery
  globals.css         # Tailwind imports + base styles
  layout.tsx          # Root layout (ThemeProvider, metadata)
  page.tsx            # Homepage
  providers.tsx       # next-themes ThemeProvider

components/           # Shared React components
  about.tsx           # About / bio section
  footer.tsx          # Site footer
  hero.tsx            # Hero section (photo, intro, CTAs)
  libre-devops.tsx    # Libre DevOps callout section
  navbar.tsx          # Site header
  skills.tsx          # Skills grid
  social-links.tsx    # Social icon strip (config-driven)
  terminal.tsx        # Animated terminal widget
  theme-toggle.tsx    # Dark/light toggle button

lib/
  site.ts             # Site config + social links definition

public/               # Static assets (photo, meme images)
```

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build     # static export → out/
npm run lint      # ESLint
npx tsc --noEmit  # type check
```

## Making changes

**Update bio or links** — edit `lib/site.ts` for URLs/config, or the relevant component in `components/` for copy changes.

**Add a social link** — add an entry to `socialLinks` in `lib/site.ts` and map the icon key in `components/social-links.tsx`.

**Add a meme** — drop the image into `public/memes/` and increment the array length in `components/memes/page.tsx`.

## Contributing

Issues and pull requests are welcome. Use the issue templates for bug reports, feature requests, or content change suggestions.

## License

MIT
