# MEENDEV

The portfolio of Alameen Ahmed. Ideas into reality.

One page, one scroll timeline: an architectural 3D environment, a ribbon carrying
fragments of real project interfaces, a transformation into the work itself, then
the person behind it and a way to get in touch.

## Stack

- React 18, TypeScript, Vite
- Three.js with @react-three/fiber and @react-three/drei
- GSAP with ScrollTrigger for the scroll driven interface motion
- Framer Motion for interface transitions (navigation, case study sheets, portrait tilt)
- Tailwind CSS for layout, custom CSS for the type system and materials

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type check and production build
```

The dev server is pinned to port 3000 so the sandbox preview can reach it.

## Structure

```
src/
  App.tsx                 page composition and the case study overlay state
  components/
    Nav.tsx               fixed navigation and the mobile menu
    Hero.tsx              scene 01, the arrival
    Journey.tsx           scene 02 and 03, opposing type lines and the transformation
    Work.tsx              scene 04, sticky lead cards and the remaining builds
    CaseStudy.tsx         accessible full screen case study sheet
    About.tsx             scene 05, biography and the technical system
    Contact.tsx           scene 06, contact details and footer
  scene/
    Scene.tsx             the single fixed canvas, WebGL check and lazy mount
    Experience.tsx        lighting, environment and scene contents
    Rig.tsx               camera track driven by scroll
    Structure.tsx         the architectural ribs
    Ribbon.tsx            custom tube shader plus the project panels
    Sculpture.tsx         the signature knot
    Portal.tsx            the final arch
    Dust.tsx              depth particles
  lib/journey.ts          the shared scroll and pointer store
  data/projects.ts        project content
public/                   portrait, wordmark and project screenshots
```

## The journey

`src/lib/journey.ts` holds one mutable store. A scroll listener writes `raw`,
the scene damps it into `smooth` inside a single `useFrame`, and every scene
element reads from that one value. That is what makes the whole 3D sequence
reversible: nothing is animated forward, everything is a function of progress.

Stage map:

| Progress | Scene |
| --- | --- |
| 0.00 to 0.24 | Arrival: ribs folded, sculpture leaning with the pointer |
| 0.24 to 0.45 | Journey: ribbon travels, panels appear along the curve |
| 0.40 to 0.66 | Transformation: panels leave the curve for a grid |
| 0.63 to 0.82 | Panels fade as the DOM gallery takes over |
| 0.82 to 1.00 | The arch opens for the contact scene |

## Content

Project descriptions come from the live sites and public repositories of the
projects themselves. No client, metric, testimonial or achievement is claimed
that the work does not show. MEEN COSMOS has no public link yet, so it carries
an orbital diagram instead of a screenshot.

The portrait and the MEENDEV wordmark are the owner's own supplied assets. The
wordmark is cropped from the supplied artwork and screen blended so its dark
plate disappears on dark surfaces.

## Accessibility and performance

- Semantic landmarks, a skip link, visible focus states and keyboard reachable controls.
- The case study sheet is a modal dialog: focus moves in, Tab stays inside, Escape closes, focus returns.
- `prefers-reduced-motion` stops the scroll driven motion, freezes the 3D scene and disables transitions.
- Without WebGL the page renders a static backdrop and every section stays readable.
- The canvas is pointer transparent and mounted after first paint; project panels load only after the hero.
- Panels use downscaled textures, geometry and materials are disposed on unmount, and rendering is capped at 1.6 DPR.

## Environment

The development container for this repository is defined outside the repo in the
Base44 environment configuration (`docker-compose.base44.yml`), not here.
