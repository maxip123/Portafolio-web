# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio of Maximiliano Prieto: a single-page, Spanish-language site (`lang="es"`, rioplatense voseo) built with React and Vite. It has no router, backend or test suite. Product context lives in `PRODUCT.md`; the page's design contract is in `.impeccable/surfaces/`.

The app lives in `Mi-portafolio/`, not the repository root. `vercel.json` is at the root, but there is no root `package.json`, so the deploy depends on the Vercel project's Root Directory setting.

## Commands

Run these from `Mi-portafolio/`:

```bash
npm install
npm run dev      # Vite dev server
npm run build    # production build to dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

No test runner is configured. Verify changes with `npm run build`, `npm run lint` and a check in the browser at desktop and phone widths. `.claude/launch.json` defines the `portafolio` dev server for the preview browser.

## Architecture

- `src/App.jsx` composes the page: Navbar, then Hero (intro), Projects (the register), About and Skills inside `<main>`, then Footer (the contact close, `#contacto`).
- **The register.** `Projects.jsx` renders `src/data/projects.js` as rows of a table. Each row is an accordion button, and its panel shows the description, engineering notes, stack, live link, a demo video and real screenshots (opened in a native `<dialog>`). To add a project, add an entry there and import its images from `src/assets/projects/<id>/`.
- **Demo videos.** The entry's `demo` key names `public/demos/<demo>.mp4` and its poster `<demo>.jpg`. `DemoVideo` in `Projects.jsx` plays the video muted and looped only while it is on screen, and shows controls instead under reduced motion. `traineros.mp4` is copied from the TrainerOS landing (its Remotion project lives in that repo). `lomas` and `argentinos` are rendered from the Remotion project in `videos/` at the repo root (see below).
- **Screenshots must not show real people's data.** The Lomas Fight shots were taken from the current app running against a mock API with invented data; the Argentinos shots come from that project's own demo seed (`docs/screenshots`).
- `Skills.jsx` matches each technology to the projects whose `stack` uses it, so adding a project updates the "used in" lines.
- Contact details live in `src/data/contact.js`; the Navbar, Hero and Footer all read them from there.
- **Spanish and English.** The language lives in a Zustand store (`src/store/useLanguage.js`, persisted to `localStorage` as `portafolio-idioma`, Spanish by default) and the switch is in the Navbar. Interface copy is in `src/i18n/ui.js` (`es` and `en` with the same shape). Project texts in `data/projects.js` are written as `{ es, en }`. Components read both through `useT()`, which returns `t` (the interface strings) and `tr` (which picks the right half of a `{ es, en }` value). Any new copy needs both languages. `App.jsx` keeps `<html lang>` and the document title in sync.
- **Scroll reveals.** `src/hooks/useReveal.js` marks `[data-reveal]` elements with `data-in` once they are on screen. The CSS hides the initial state only under `html.has-reveal`, which is never added with reduced motion.
- Site title, SEO metadata and the Google Fonts link are in `index.html`.

## Demo videos (`videos/`)

A separate Remotion project, in the same style as the TrainerOS landing demo: each step shows real screenshots in a browser or phone frame, with a pointer or tap, a slow zoom and a line of text, and the video ends on the product's brand. `src/kit.tsx` holds the shared pieces; `src/Lomas.tsx` and `src/Argentinos.tsx` are the compositions, each in its product's colors and fonts. Screenshots live in `videos/public/<project>/`, and pointer and zoom positions are in screenshot pixels.

```bash
cd videos
npm install
npm run studio              # preview and tweak the timing
npm run render              # writes Mi-portafolio/public/demos/{lomas,argentinos}.{mp4,jpg}
```

## Styling

All styles are in `src/styles/index.css`, with no CSS framework. The portfolio tokens in `:root` define a warm charcoal ground, bone ink and a single terracotta `--accent`, set in Bricolage Grotesque, Geist and JetBrains Mono. Responsive rules are at the end of the file (1180px, 860px and 560px breakpoints).

## Content rules

Project facts (stack, features, engineering notes) must come from the projects' real code under `C:\Users\juanm\Desktop\Code\` (TrainerOS, Argentinos, LomasFight). Don't invent clients, metrics or testimonials. Demo data must stay labelled as sample data.

## Leftovers

- `three`, `@react-three/*` and `framer-motion` are still in `package.json` but are not imported anywhere.
- The root `README.md` still describes the old structure and Bootstrap.
