# TAVERNE. — Portfolio M. Wahyu Hidayat

Astro 7 site built from the Figma file *Portfolio M. Wahyu Hidayat* (page "Web Design 2").

## Requirements

- Node.js **24** (pinned in `.node-version`; Astro 7 needs Node >= 22.23.4).
  With fnm: `fnm use` inside this folder.

## Commands

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Dev server at `localhost:4321`          |
| `npm run build`   | Build the static site to `./dist/`      |
| `npm run preview` | Preview the build                       |
| `npx astro check` | Type-check `.astro` / `.ts` files       |

## Pages

| Route           | Source                          | From Figma? |
| --------------- | ------------------------------- | ----------- |
| `/`             | `src/pages/index.astro`         | Yes — "Front Door" (110:699) |
| `/bar`          | `src/pages/bar.astro`           | Yes — "Bar Counter" (110:741) |
| `/work`         | `src/pages/work/index.astro`    | No — styled with the same tokens |
| `/work/<id>`    | `src/pages/work/[id].astro`     | No |
| `/commission`   | `src/pages/commission.astro`    | No — placeholder text/contacts |
| `/about`        | `src/pages/about.astro`         | No — placeholder text |

The two scenes are drawn on a fixed 1920×1080 stage (`src/components/Stage.astro`) that is
scaled to fit the window, so the composition matches Figma exactly. On portrait phones the
scene becomes very small — a dedicated mobile design is still needed.

## Adding a portfolio piece

1. Put the images in `src/assets/works/<project-name>/` (jpg, png, webp, avif, gif, svg, tiff).
2. Create `src/content/works/<project-name>.md`:

```md
---
title: Project name
category: Branding
year: 2026
client: Optional client
summary: One-line summary shown on the detail page.
cover: ../../assets/works/<project-name>/cover.jpg
coverAlt: Describe the cover image
order: 1            # lower = listed first
draft: false        # true = hidden in production builds
gallery:
  - src: ../../assets/works/<project-name>/image-1.png
    alt: Describe the image
    caption: Optional caption
    size: half      # half = two per row, full (default) = full width
---

Project story in Markdown.
```

Astro checks that every image exists at build time and outputs optimised, responsive WebP
versions automatically. Delete the two `sample-*` entries and their image folders when you add
your own work.
