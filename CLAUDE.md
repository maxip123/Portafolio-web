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
- **The register.** `Projects.jsx` renders `src/data/projects.js` as rows of a table. Each row is an accordion button, and its panel shows the description, engineering notes, stack, live link, an interactive demo and real screenshots (opened in a native `<dialog>`). To add a project, add an entry there and import its images from `src/assets/projects/<id>/`.
- **Demos.** `src/components/demos/` holds one lazy-loaded component per project (`ArgentinosDemo`, `TrainerDemo`, `LomasDemo`), selected by the entry's `demo` key. Each one recreates a piece of the real app with sample data and in that product's own visual language. Each demo derives state the way the real system does: the standings come from finished matches, "al día" comes from the due date. `DemoTabs.jsx` is the shared accessible tab list.
- `Skills.jsx` matches each technology to the projects whose `stack` uses it, so adding a project updates the "used in" lines.
- Contact details live in `src/data/contact.js`; the Navbar, Hero and Footer all read them from there.
- Site title, SEO metadata and the Google Fonts link (portfolio fonts plus each demo's fonts) are in `index.html`.

## Styling

All styles are in `src/styles/index.css`, with no CSS framework. The portfolio tokens in `:root` define a warm charcoal ground, bone ink and a single terracotta `--accent`, set in Bricolage Grotesque, Geist and JetBrains Mono. Demo styles are scoped by prefix (`arg-`, `tos-`, `lf-`) and use their product's own colors on purpose; keep those prefixes unique, because a shared class name between a demo's chrome and its contents has already caused a bug. Responsive rules are at the end of the file (1180px, 860px and 560px breakpoints).

## Content rules

Project facts (stack, features, engineering notes) must come from the projects' real code under `C:\Users\juanm\Desktop\Code\` (TrainerOS, Argentinos, LomasFight). Don't invent clients, metrics or testimonials. Demo data must stay labelled as sample data.

## Leftovers

- `three`, `@react-three/*` and `framer-motion` are still in `package.json` but are not imported anywhere.
- The root `README.md` still describes the old structure and Bootstrap.
