# Madana GS — Portfolio

A fully custom React + Tailwind portfolio, built off the layout language of the
reference site (grid backdrop, floating pill menu, dark overlay nav, curated
project grid, big closing CTA) — restyled into a strict white/black palette
and populated with content pulled from your resume.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

## Stack

- **React 19 + Vite**
- **Tailwind CSS v4** (tokens defined in `src/index.css` under `@theme`)
- **Framer Motion** — scroll reveals, menu transitions, signature-line draw-on
- **Lenis** — buttery smooth-scroll feel
- **lucide-react** — icon set (a couple of brand icons are hand-inlined as SVG
  in `src/components/Contact.jsx` since lucide dropped brand glyphs)

## Where everything lives

```
src/
  data.js                 ← ALL your content: name, projects, skills,
                             achievements, experience, education.
                             Edit this file first for any copy change.
  components/
    Hero.jsx              ← name / role / location / signature scribble
    FloatingMenu.jsx       ← bottom pill + dark overlay (Home/Works/Contact)
    SideBadge.jsx          ← vertical "MG. / Hackathon Winner" tag
    Projects.jsx           ← "Curated Projects" grid (image + text cards)
    About.jsx               ← bio, toolkit/skills, achievements, experience, education
    Contact.jsx             ← closing CTA + social links + footer
  hooks/useSmoothScroll.js ← Lenis wiring
  index.css                ← color/font tokens, grid-paper background, rails
```

## Swapping in your real images

Right now `src/data.js` uses placeholder photos from `picsum.photos` for the
two image-style project cards (Overthink, Schema Genius). To swap:

1. Drop your image files into `src/assets/`.
2. In `src/data.js`, change e.g.
   ```js
   image: "https://picsum.photos/seed/overthink-app/900/700",
   ```
   to
   ```js
   import overthinkShot from "./assets/overthink.png";
   // ...
   image: overthinkShot,
   ```
3. Same pattern works for an avatar/headshot if you want to add one later —
   just import it and drop an `<img>` wherever you'd like in `Hero.jsx` or
   `About.jsx`.

## Design notes

- Palette is strictly off-white (`#fcfbfc`) / black (`#111111`) / hairline
  gray borders, with the soft yellow reserved only for the floating menu pill
  (the one interactive accent, matching the reference screenshot exactly).
- Display type is **Anton** (condensed, bold, all-caps) paired with
  **Plus Jakarta Sans** for body copy and **JetBrains Mono** for
  labels/metadata — loaded from Google Fonts in `index.html`.
- The repeating background grid + hairline "rail" margins are the page's
  structural signature, echoing the blueprint/systems-thinking angle of the
  content itself.
