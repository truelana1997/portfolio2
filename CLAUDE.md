# portfolio-v2

The personal portfolio of Lana Bachaliashvili, a PR and account manager. It presents her work — agency campaigns, award entries, university design projects, freelance jobs — as one continuous career story told newest first, so a visitor scrolling down travels backwards through time.

Everything lives on a single route, `/`, rendered by one client component. A visitor moves through it in this order:

1. **Hero** — her name set large, her email and LinkedIn, then her introduction in her own words (first person; don't rewrite it) as a zigzag of paragraphs and pictures, on dark. The portrait is out for now.
2. **Projects** — the body of the site. One section per project: its context, a cover image or a sideways gallery of photos (with a badge if starred), a button to the campaign film if there is one, then title, year, agency, client, an About text, and any publication links. Projects run straight on from one another, separated by a hairline.
3. **Cannes Young Lions** — a short note in Lana's own words about her teammate Nino (first person; don't rewrite it), then the two competition entries, side by side in one dark box.
4. **Contact** — “Get in touch”: her email and LinkedIn again, and a P.S. that she needs no visa sponsorship.
5. **Timeline rail** — fixed over the bottom of the screen from the end of the introduction onwards (hidden on the hero, and again when scrolling back up to it), running the full project list horizontally.

A deliberate rebuild — the previous site (`../portfolio1`, a fork of Bettina Sosa's portfolio) is a content source only. **Do not port code, components, or styling from it.**

## Stack

Next.js 16 App Router + TypeScript, plain CSS (no Tailwind), `output: 'export'` static build for GitHub Pages. No backend, no CMS, no API routes.

## Shape of the site

- Single vertical scroll, reverse-chronological: newest project at the top, oldest at the bottom.
- The project is the unit of content. University / Creative Agency / In-house / Freelance / Personal are *attributes* of a project (`context`), not separate sections or sub-pages. The one exception is the two Young Lions competitions (`youngLions` in `projects.ts`): they sit together in a dark box of their own after the projects, oldest first (national gold, then the Cannes bronze), each with its medal under its image, and the rail gives the box one starred stop at its end.
- A project card shows only context, photos, video button, medals (`awards`), title, Year (`period`), Agency, Client, About (`summary`; a blank line starts a new paragraph and a single line break a new line, as in a list, and a text of several paragraphs shows as a five-line preview, the same height on every card, until a Read more button opens it — not a scrolling box, which traps the wheel and touch scrolling) and publication links. The client carries a small outlined label saying what kind of brand it is (`clientType`: Bank, Beer). Titles are the campaign's name alone, without the brand, which the client line and the rail already give. In-house projects sit together under one large heading with the company's name, its label and Lana's years there (“In-house · 2020–2023”), and don't repeat any of it on their cards. Agency and Client are left out when not known, About while `summary` is empty, and a project without photos shows a "Photos to come" frame. The `contribution`, `duration` and `outcome` fields are still in `projects.ts` but are deliberately **not rendered**. Keep Year, Agency and Client on one short line, not a stack of labelled rows: that made the page look like a generated template.
- Medals sit in a row under the photos, drawn in the text's own colour (no gold or bronze tint, as there is no accent colour): a star for gold, a ring for silver and bronze, an open circle for a shortlist. List only awards that the project's own material shows; never infer one.
- A fixed horizontal timeline rail at the bottom is the one signature interaction: it highlights the active project as you scroll and jumps to a project when clicked or tapped. Active tracking uses scroll position (not IntersectionObserver) because observer thresholds were unreliable on short mobile viewports.
- A project with more than one entry in `photos` shows them in one sideways scroller, the first as its cover: arrows at either side with a mouse, swipe on touch screens (arrows hidden; a strip of the next slide shows at the edge and the count says “Swipe →”, so it is clear there is more). It loops in both directions. A `video` adds a button under the photos that opens the film in a new tab. With `videoOpens` (YouTube links only; every agency project with a film so far, and extra.ge's billboards); `films` adds further YouTube films as slides after the photos, and a photo with a `clip` (an mp4 of our own in `public/videos/`, H.264 so every browser plays it) is that film's poster, played in place. Only one film plays at a time the film is the gallery's first slide instead: its poster and a Play film button, and the player loads only on that click and is taken away when the gallery moves on. Nothing plays by itself.
- Motion stays purposeful. No preloader or layered parallax. The mouse pointer is the introduction's ladybug without its grass (plain CSS, `app/ladybug-cursor.png` and its `@2x`); links and buttons keep the usual hand.

## Design

The frame carries no colour of its own: the campaign work is loud, so the page around it stays quiet and the only colour comes from the project images. **No accent colour**, with one exception: the rail's Young Lions stop is medal gold (`--medal`), at Giorgi's request. Emphasis is inversion (paper on ink), never a tinted chip or a coloured highlight.

- **Palette** (custom properties in `app/globals.css`): `--paper #dfe1dc` (page), `--ink #191b19` (text, active states, badges), `--deep #20231f` (the dark hero and the Young Lions box), `--muted #5f6964` (labels, secondary text), `--line` ink at 18% (hairlines).
- **Type**, loaded with `next/font` in `app/layout.tsx` and self-hosted in the static export:
  - **Archivo** (`--font-display`), set wide with `font-variation-settings: 'wdth' 116`, for everything structural: headings, labels, project meta, the rail, links in the hero.
  - **Shantell Sans** (`--font-text`), hand-lettered, for everything you read: the introduction, summaries, publication links. Chosen over Comic Sans, which can't be self-hosted and is missing on many phones.
- **Hero**: the name is sized from its own column (`container-type: inline-size` and `cqi`), not from the viewport. "Bachaliashvili" can't wrap, so viewport units let it run into the portrait on desktop and off the screen on phones. Keep that if you resize it.
- **Introduction**: each paragraph starts or ends with a picture, alternating sides. Pictures are bordered like prints and slightly tilted; a `cutout` (the ladybug) has a transparent background and no border, and keeps a thin light edge because its black crayon would vanish on the dark page. Several `photos` on one paragraph lie in a pile, each at its own angle; the pile is its own control, with no arrow (Giorgi disliked both a wavy and a straight one): dragging, swiping or clicking it sends the top one to the bottom, looping. With a mouse a round “Drag” label takes the pointer's place, touch screens get a “Swipe the photos” line until first use, and a hidden button serves the keyboard. An `aside` adds one more picture on the other side of the text, set a little higher (below the text when there is no room). On wide screens the rows slide up into each other's empty corners (negative top margins per row in `globals.css`), because the page had become too long to scroll: check for overlaps at 1101px and up when adding a row or a longer text. Paragraphs still waiting for a picture run as plain text. A paragraph's `sound` makes some of its words play a clip on click (“it is tiiimeee”); nothing ever plays by itself.
- **Projects** run on with a hairline between them and moderate padding; no cards, no gaps.
- **Galleries** fill their frame. Each project sets the frame's shape (`frame`, 4:3 by default) to suit most of its photos, and two photos in brackets share a slide side by side, so upright posters pair up into a wide frame. A slide within about 12% of the frame's shape is trimmed to fill it (about 6% a side, which keeps clear of lettering at the edges); one further off is shown whole on a blurred, enlarged copy of itself (`.gallery-fill`), unless its photo is marked `crop` (nothing near its edges). Don't trim harder to get rid of the blur: much of the artwork has lettering near its edges. Each photo carries its `width` and `height`; take them from the file when adding one.
- **Rail**: items carry the brand's name (`tab`), not the project title, on up to two lines; neighbouring projects with the same `tab` (extra.ge's four) share one stop. They share the width on wide screens (108–200px each) and the rail scrolls horizontally once they no longer fit (phones use 140px items).

## Files

- `content/projects.ts` — all content, newest first. Add projects here.
- `content/introduction.ts` — the introduction, paragraph by paragraph, with its pictures (`public/images/intro/`).
- `components/Portfolio.tsx` — the page and the timeline rail logic.
- `components/ProjectMedia.tsx` — a project's photos, gallery arrows, and video button.
- `components/Awards.tsx` — the row of medals under a project's photos.
- `components/ProjectAbout.tsx` — a project's About text and its Read more button.
- `components/PhotoStack.tsx` — an introduction picture, or a draggable pile of them.
- `components/SoundWords.tsx` — words that play a clip (`public/audio/`).
- `app/globals.css` — the entire visual system (palette, type, layout).
- `app/layout.tsx` — font loading and page metadata.
- `app/icon.png` — the browser tab icon, a square 192px copy of the introduction's ladybug. Next links it and adds the base path itself.
- `lib/basePath.ts` — `assetUrl()`, the base-path prefix for files in `public/`.
- `public/images/<project>/` — project imagery.

## Deployment

GitHub Actions builds the static export and publishes it to GitHub Pages (`.github/workflows/deploy.yml`, on push to `main`). Pages' repository setting **Source** must be **GitHub Actions**.

A project site is served from a sub-path (`/<repo>`), so the workflow passes `NEXT_PUBLIC_BASE_PATH` to the build. Next prefixes its own routes and bundles, but **anything referenced by a plain string in `public/` must go through `assetUrl()`** — an `<img src>`, a PDF link. A missing `assetUrl()` works locally and 404s only once deployed.

## Content caveat

Entries with `periodIsEstimated: true` (no longer marked on the page, at Giorgi's request) have placeholder dates that still need confirming — currently only UN Women. The two Young Lions entries carry real dates taken from the award records.

## Checks

`npm run dev` (port 3000). `npm run build` and `npm run lint` must both pass before any change is considered done.

`@next/next/no-img-element` is off in `eslint.config.mjs`: the site is a static export with `images: { unoptimized: true }`, so `next/image` has nothing to optimise.
