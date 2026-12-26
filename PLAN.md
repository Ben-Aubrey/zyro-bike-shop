# Plan

What is done, and what comes next. Update this file when a task changes.

## Done

- [x] Multipage structure with shared `Nav` and `Footer`.
- [x] Home: hero with the Three.js bike, range preview, why-ZYRO block, journal preview.
- [x] Bikes: series filter, price sort, card grid, buying and service block.
- [x] Bike detail: copy, highlights, specs, colour picker, other models.
- [x] Journal, gallery, about, account and contact pages, plus a not-found page.
- [x] Nav search over bikes, stories and FAQs, with a dropdown of results.
- [x] Scroll reveals that cannot leave a block hidden.
- [x] Live OpenStreetMap on the contact page, with directions and a larger-map link.
- [x] Keyboard and screen-reader basics: skip link, focus states, labels on inputs and
      controls.
- [x] Narrow-screen check of every page at 390 px, wide check at 1400 px.

## Next

### Content

- [ ] Replace the placeholder copy in `lib/data.js` with final text, prices and specs.
- [ ] Replace the drawn bike images with real photographs of each model.
- [ ] Write the full journal stories; each one has an excerpt and one opening line.

### Features

- [ ] Send the contact form to a real inbox (needs a form service or a small backend).
- [ ] Add a test-ride booking step with date and model pick.
- [ ] Make the account screen work with real sign-in.
- [ ] Add a stock or size guide per model.

### Quality

- [ ] Add a test runner and tests for `searchSite` and the price sort.
- [ ] Split the bundle: the build is one file of about 850 kB, mostly Three.js.
- [ ] Load Three.js only on the pages that show the 3D bike.
- [ ] Check the site in Safari and Firefox.
- [ ] Run a Lighthouse pass on the built site.

### Delivery

- [ ] Add a remote and push the repo.
- [ ] Deploy the built site and set a real domain.

## Open questions

- Do we keep the map on OpenStreetMap, or move to a provider with a dark style?
- Does the brand need prices in euro instead of dollar?
- Is a blog page with one story per URL wanted, or is the single journal page enough?

## Known limits

- The contact form does not send.
- The map needs an internet connection.
- There is no backend, no database and no analytics.
