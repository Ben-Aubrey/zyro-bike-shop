# ZYRO — electric bikes

A single-page-per-section marketing site for ZYRO, a fictional electric-bike maker in
Rotterdam. Look: black and gold, large type, quiet motion. Tagline: "Silent power. Open
road."

## Stack

- Vite 6 + React 18
- Tailwind CSS v4 (theme tokens in `src/index.css`)
- React Router 7
- GSAP for the scroll reveals, Three.js for the hero bike

## Run it

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

There is no test runner and no backend.

## Pages

| Path | Content |
| --- | --- |
| `/` | Hero with the 3D bike, range preview, why ZYRO, journal preview |
| `/bikes` | Filter by series, sort, full range, service and test-ride block |
| `/bikes/:slug` | One model: copy, highlights, specs, colours |
| `/inspiration` | Journal stories |
| `/gallery` | Product gallery of every model |
| `/about` | Workshop story, numbers, values, timeline |
| `/account` | Sign-in and create-account screens (preview only, no backend) |
| `/contact` | Form, workshop details, map, FAQs |
| `*` | Not found |

## Where things live

```
src/
  App.jsx              routes, skip link, main landmark
  index.css            Tailwind import, theme tokens, motion classes
  lib/data.js          all bikes, stories, FAQs, brand details
  lib/search.js        search index built from data.js, searchSite()
  lib/bike.js          Three.js bike model
  lib/stills.js        cached bike renders
  components/          Nav, Footer, Search, Hero, Showcase, BikeCard, Motion, ...
  pages/               one file per route
```

## Notes

- **Content**: every model, story and FAQ is in `src/lib/data.js`. Change text there, not in
  the pages.
- **Search**: the nav search reads bikes, journal stories and FAQs from `lib/search.js`. A
  result matches when every typed word is in the item text. Max 8 results. No library, no
  backend.
- **Reveal**: blocks marked `data-anim` fade in when they reach the screen. An
  IntersectionObserver does the main work, and a sweep on scroll plus a 200 ms check makes
  sure no block stays hidden. With `prefers-reduced-motion` nothing is hidden.
- **Map**: the contact map is an OpenStreetMap embed in an iframe, so it needs an internet
  connection.
- **Form**: the contact form does not send anything. It stops the submit and says so.
- **Images**: bike images are drawn in the browser, so there are no photo files in the repo.
