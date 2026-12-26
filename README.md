# Vancouver Tennis Guide

Courts, gear, shops and people for anyone who wants to play tennis in Vancouver. A single static page built with [Astro](https://astro.build), TypeScript and Tailwind CSS, hosted on Vercel at [vancouver-tennis.vercel.app](https://vancouver-tennis.vercel.app).

## Commands

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm install`     | Install the dependencies                  |
| `npm run dev`     | Start the dev server on `localhost:4321`  |
| `npm run check`   | Check types in the `.astro` files         |
| `npm run build`   | Build the site into `dist/`               |
| `npm run preview` | Serve the built site locally              |

## Where things are

- `src/components/Courts.astro`: the courts. Add a `note` to a court to show a personal tip under its name.
- `src/components/Lists.astro`: gear, people and shops
- `src/components/Matches.astro`: local tournaments. Check the dated line each year.
- `src/styles/global.css`: colours, font and shared styles
- `src/photos/`: photos, resized and converted at build time
- `vercel.json`: redirects from the old pages

## Dependency overrides

`package.json` overrides `css-select`, `css-what` and `domutils`. Astro uses them through SVGO, and the versions SVGO asks for have known vulnerabilities. Remove the overrides once `npm audit` is clean without them.
