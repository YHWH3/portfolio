# Paul: selected work

A static portfolio for GitHub Pages. It has no build step, no framework and no trackers.

## Structure

```
index.html          all content; it reads fine without JavaScript
assets/styles.css   tokens, layout, light by default, dark from the header switch (remembered)
assets/app.js       theme switch, work-index preview, system map, Freelance OS reel, image viewer
assets/img/         screenshots (WebP; demo data or public pages only)
```

## Run locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Accessibility

- Landmarks, a skip link, and keyboard control for the map, the reel and the image viewer
- Respects `prefers-reduced-motion`; the theme switch is a labelled toggle button
- Checked with axe-core against WCAG 2.1 AA in both themes, at 1280 px and 390 px wide

## Editing

- Work index: each row in `#work` is a link with `data-img` (the preview image name in `assets/img`, without `.webp`). Add `data-fit` for tall phone shots.
- System map: each box is a `g.node[data-node]` in the SVG, and its text lives in `<template id="d-NAME">`. Lines are `path.wire` with `data-ends="a b"`, plus the class `live` or `plan` (plain means same platform).
- Images open in the viewer when wrapped in a button with `data-view="GROUP"`; buttons that share a group page through together.
