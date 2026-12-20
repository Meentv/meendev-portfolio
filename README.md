# MEENDEV Portfolio

The personal portfolio of **Alameen Ahmed** (MEENDEV), a full-stack developer with a frontend focus, based in Ilorin, Nigeria.

**Develop. Design. Deploy.**

A single-page, dark-mode portfolio built to show the work instead of describing it: real screenshots captured from every live project, a written case study behind each build, an honest capabilities list, and downloadable CVs.

---

## What is on the page

| Section | Anchor | Contents |
| --- | --- | --- |
| Hero | `#top` | Name, role, current availability, and the closing tagline |
| Selected work | `#work` | Six projects with desktop, mobile and interior screenshots, each opening a case study |
| Capabilities | `#capabilities` | Frontend, backend and data, interactive web, and tooling, with work-in-progress clearly labelled |
| About | `#about` | Portrait, education, toolkit, summit photos and an inspiration poster |
| Experience | `#community` | Independent product work and campus technology work |
| Contact | `#contact` | Email, phone, WhatsApp, GitHub, LinkedIn and both CV downloads |

The two CVs are reachable from the navigation, the contact section, and a floating button that drifts around the viewport.

## Projects featured

| Project | Purpose | Status |
| --- | --- | --- |
| [MEEN Cosmos](https://cosmos-explorer-seven.vercel.app/) | Interactive astronomy atlas and 3D Solar System | Live |
| [90 Fall Chess](https://90fall-chess.vercel.app/) | Story-driven single-player chess, installable as an app | Live |
| [Veyora Properties](https://veyora-properties.vercel.app/) | Property discovery platform for browsing and comparison | Live |
| [Cruz Gadgets](https://cruz-gadgets.vercel.app/) | Gadget catalogue with a browser-based admin interface | Live |
| [Al-Hikmah Prep](https://al-hikmahprep.vercel.app/) | University revision and learning workspace | Live |
| [Morrow Coffee Co.](https://morrow-coffee-co-rosy.vercel.app/) | Coffee storefront rebuild with full ordering journeys | Development preview |

[Nature's Herbal Remedies](https://nature-s-herbal-remedies.vercel.app/) is listed as additional work: a responsive product landing page with a WhatsApp enquiry flow.

## Tech stack

- **React 18** with **TypeScript**
- **Vite 6** for the dev server and production build
- **Tailwind CSS 3** with a custom token layer in `tailwind.config.js`
- Raw SVG icons bundled from `src/assets/icons`, no icon library
- Static hosting friendly: `npm run build` emits a plain `dist/` folder

## Design system

- **Palette:** deep navy (`navy-950` to `navy-700`), electric blue, cyan, a single violet accent, and `mist` for secondary text
- **Typography:** Inter Tight for headings and body, Instrument Serif italic for accents, JetBrains Mono for labels and metadata
- **Motion:** an opening sequence on every visit, scroll reveals, and a drifting CV button. The opening can be dismissed with its skip control, and visitors who prefer reduced motion skip it entirely

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # type-check, then build to dist/
npm run preview    # serve the production build on port 3000
npm run typecheck  # tsc --noEmit
```

## Project structure

```
index.html                 document head, fonts, social metadata
src/
  main.tsx                 entry point
  App.tsx                  page shell, intro gating, section order
  components/              one file per section plus Nav, Footer, CaseStudy,
                           CvFlyButton, Intro, Reveal and Icon
  data/site.ts             all editable content and the project schema
  styles/index.css         Tailwind layers, base styles and component classes
  assets/icons/            source SVG icons
public/
  images/                  brand, portrait, community photos, project screenshots
  cvs/                     the downloadable CV files
  logo.png, logo-128.png   brand marks and favicon
```

## Editing content

Almost everything visible on the page comes from `src/data/site.ts`:

- `site` holds the name, role, tagline, location and contact links
- `cvs` holds the two downloadable CVs, with their file paths and MIME types
- `projects` holds the six featured builds: purpose, status, summary, contribution, tech, live URL, screenshots and case study copy
- `additionalWork`, `capabilities` and `experience` hold the remaining lists

Screenshots live under `public/images/projects/<slug>/` and are referenced from the project entries. The CV files live in `public/cvs/`; if a file is replaced, update the `href` and `type` in `cvs` to match.

## Deployment

The site is fully static. Run `npm run build` and serve or upload the `dist/` folder to any static host, for example Vercel, Netlify or Cloudflare Pages. No environment variables or server runtime are required.

## Contact

- Email: alameenahmed588@gmail.com
- GitHub: [@Meentv](https://github.com/Meentv)
- LinkedIn: [Alameen Ahmed](https://www.linkedin.com/in/alameen-ahmed-53b402429/)

---

Copyright 2026 Alameen Ahmed. All rights reserved. The written content, photographs and CV files in this repository are personal material and are not licensed for reuse.
