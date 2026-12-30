# Stalin Bhuvanendran — Portfolio

React 19 + Vite. No runtime dependencies beyond React; all motion is CSS + small hooks.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run lint
```

## Where things live

| Path | What |
| --- | --- |
| `src/data/content.js` | **All personal content** — profile, links, skills, experience, projects. Edit here. |
| `src/index.css` | Design tokens (light/dark), type, reveal + button primitives |
| `src/components/` | One component per section (`Hero`, `About`, `Skills`, `Experience`, `Projects`, `Contact`), plus `Nav`, `Intro`, `Ticker` |
| `src/components/ui/` | Reusable bits: `Reveal`, `SplitText`, `SectionHead`, `Magnetic`, `Cursor`, icons |
| `src/hooks/` | `useReveal` (shared IntersectionObserver), `useScrollProgress` (scroll → CSS var), `useTheme`, `useCopy`, `useClock` |
| `src/styles/` | Per-section stylesheets |

Design: *Paper & Signal* — bone paper, carbon ink, one rust-vermilion accent.
Fonts: Big Shoulders (display), Newsreader (text), Martian Mono (meta).
Reduced-motion users get no intro, no loops and instantly-settled reveals.
