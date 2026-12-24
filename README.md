# Mohammad Mirzaie — Portfolio

Personal site of Mohammad Mirzaie — Backend & Full-Stack Engineer (NestJS, Node.js,
PostgreSQL, Redis, Docker), currently deepening into network and application security.

Live: [mohammad-mirzaie.vercel.app](https://mohammad-mirzaie.vercel.app)

![Portfolio cover](public/banner.png)

## Design

The visual language is borrowed from **engineering drawings**, and built out of the
logo itself rather than generic UI decoration:

- **30° hatching** — the logo's two teal bars run at ~30°. That angle becomes the
  site's hatch pattern (status cells, screenshot frames), its section marker
  (`components/ui/Bars.tsx`) and its list bullets.
- **Title block** — the hero ends with a spec table, like the title block in the corner
  of a technical drawing: experience, core stack, current focus, availability.
- **Margin headings** — on laptops and up, text-heavy sections keep their heading in a
  sticky left column, like the margin notes of a technical document; visual sections
  (work, packages) use the full width. On phones and tablets every section stacks into
  a single full-width column, and the hero centres around the mark.
- **Type** — Archivo (variable, with a width axis) runs semi-expanded for display and
  normal width for body; IBM Plex Mono handles every "system" detail — indices, dates,
  stacks, code. Both are self-hosted with `next/font/local`, so builds never depend on
  a font CDN.
- **Palette** — unchanged brand colours: `#050b14` surface, signal teal `#2dd4c7`, and
  warm amber `#f2b155` reserved for open source and security.

## Motion budget

Scrolling should cost nothing, so motion is deliberately small:

| What | How |
|---|---|
| Floating **M** logo | GSAP tween (`components/animation/LogoAnimation.tsx`) — the one continuous animation |
| Hero entrance | Pure CSS keyframes (`.intro`), opacity + transform only |
| Section reveals | One `IntersectionObserver` for the whole page (`components/motion/ScrollReveal.tsx`); each block fades in once |
| Active nav item | One `IntersectionObserver` (`components/motion/SectionSpy.tsx`) toggling `aria-current` |

Rules: only `opacity` and `transform` ever animate; no `filter: blur`, no
`backdrop-filter`, no infinite background animations. Reveals never hide content that
is already on screen, so without JavaScript — or with `prefers-reduced-motion` —
everything is simply visible.

## Architecture

Server-first App Router. Every section is a Server Component; client code is limited
to small leaves with one job each:

| Client component | Why |
|---|---|
| `animation/LogoAnimation.tsx` | GSAP float for the hero mark |
| `motion/ScrollReveal.tsx` | Scroll reveals (renders nothing) |
| `motion/SectionSpy.tsx` | Highlights the current section in the nav (renders nothing) |
| `navbar/MobileMenu.tsx` | Open/close state for the mobile menu |
| `box/InstallSnippet.tsx`, `box/CopyButton.tsx` | Clipboard access |
| `footer/LocalTime.tsx` | Live Tehran time via `useSyncExternalStore` (no hydration mismatch) |

### Editing content

All copy lives in **`src/data/profile.ts`** — roles, toolkit, projects, packages,
security track, links. Sections render from it, so updating the site rarely means
touching JSX.

## Contact, not a PDF

The site *is* the résumé, so there is deliberately no downloadable résumé file and no
phone number anywhere. Contact goes through email and the linked profiles (GitHub,
LinkedIn, Telegram, npm).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Project structure

```
src/
├── app/
│   ├── fonts/              # Self-hosted Archivo + IBM Plex Mono (OFL)
│   ├── layout.tsx          # Fonts, metadata, Person JSON-LD
│   ├── page.tsx            # Home page
│   ├── not-found.tsx       # Custom 404
│   ├── robots.ts / sitemap.ts
│   ├── globals.css         # Theme tokens + base styles
│   └── index.css           # Hatching, reveal system, component styles
├── components/
│   ├── animation/          # LogoAnimation (GSAP)
│   ├── banner/             # MainBanner — hero + title block
│   ├── box/                # InstallSnippet, CopyButton
│   ├── footer/             # MainFooter, LocalTime
│   ├── header/             # MainHeader — navbar + hero
│   ├── motion/             # ScrollReveal, SectionSpy
│   ├── navbar/             # MainNavbar, MobileMenu
│   ├── section/            # SectionShell + About, Experience, Projects,
│   │                       # OpenSource, Security, Contact
│   └── ui/                 # Bars — the logo-derived marker
├── data/profile.ts         # All site content
└── lib/utils/CnT.ts        # cn() — clsx + tailwind-merge
```

## Tech stack

Next.js 16 (App Router, React Compiler) · React 19 · TypeScript (strict) ·
Tailwind CSS 4 · GSAP · Lucide / React Icons

## Deployment

Deploys as-is to [Vercel](https://vercel.com/new) — connect the repository and it
detects the Next.js project automatically.

## License

This is a personal portfolio. Feel free to use the code structure as a reference, but
please don't reuse the personal content or images. The bundled fonts are
under the SIL Open Font License (see `src/app/fonts/`).
