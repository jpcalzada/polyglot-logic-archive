# Polyglot Logic Archive

## Tech Stack
- **Framework:** Astro 5 with TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with glassmorphism Neo-Skeuomorphic design
- **Content:** MDX with KaTeX for math rendering
- **Testing:** Vitest with jsdom
- **SEO:** @astrojs/sitemap, robots.txt, Open Graph meta tags
- **Colors:** Deep Indigo (#1A237E) primary, Soft Amber (#FFB300) secondary

## Architecture
- `src/components/` — Astro components (Header, Footer, MathBreakdown, etc.)
- `src/content/blog/` — MDX blog posts with frontmatter schema
- `src/layouts/` — Page layouts (BlogPost)
- `src/pages/` — File-based routing
- `src/styles/global.css` — Tailwind imports and custom properties

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run test` — Run Vitest tests
- `npm run preview` — Preview production build

## Design Decisions
- Neo-Skeuomorphic glassmorphism: backdrop-blur + semi-transparent backgrounds + subtle borders
- Dark mode via `.dark` class on `<html>`, persisted in localStorage
- MathBreakdown component uses native `<details>/<summary>` for collapsible math solutions
- Content uses Astro Content Collections v2 with glob loader
- KaTeX CSS loaded via CDN in BlogPost layout
