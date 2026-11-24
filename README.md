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
| `/work`         | `src/pages/work/index.astro`    | Yes — "Counter Top" (exported SVG) — the house menu |
| `/work/<id>`    | `src/pages/work/[id].astro`     | No |
| `/commission`   | `src/pages/commission.astro`    | Yes — "Order" + "Receipt" (exported SVGs) — the order waiver |
| `/about`        | `src/pages/about.astro`         | No — placeholder text |

The scenes are drawn on a fixed 1920×1080 stage (`src/components/Stage.astro`) that is
scaled to fit the window, so the composition matches Figma exactly. On portrait phones the
scene becomes very small — a dedicated mobile design is still needed.

## The order waiver (`/commission`)

"Wanna order a drink?" at the bar leads here. The keeper's hand slides an order waiver across
the counter (shown 1.2x the Figma frame so the print reads). It can be filled in, ticked and
signed (one click on "Sign here") to try it out, but nothing is required and nothing is sent:
"SIGN & SLIDE IT BACK" hands it over as it is. The hand takes it away and brings back a receipt,
which is brought into focus while the counter dims.
"WRITE ANOTHER" brings a fresh waiver with the next order number.

The artwork comes from the exports in `src/assets/scene/order/*.source.svg`:

- The counter, papers and hand are pre-rendered bitmaps (AVIF + WebP).
- The text is HTML (Inter, fitted to the outlined text of the export).

## Adding a portfolio piece

1. Put the images in `src/assets/works/<project-name>/` (jpg, png, webp, avif, gif, svg, tiff).
2. Create `src/content/works/<project-name>.md`:

```md
---
title: Project name
category: Brand identity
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
versions automatically.

On `/work` the works appear in the house menu book, **six per spread**, in `order`. Each row
shows the number, `title`, `category` and `year`; hovering a row previews its `cover` on the left
page; clicking opens the detail page. With more than six works, folded top corners (and ←/→)
turn the page. Keep titles short — longer ones are cut off with an ellipsis.

The six `sample-*` entries (titled `[PROJECT NAME]`) and their folders in `src/assets/works/`
are placeholders: replace or delete them when you add your own work.
