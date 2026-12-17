# portfolio-v2

The personal portfolio of Lana Bachaliashvili, a PR and account manager. It presents her work — agency campaigns, award entries, university design projects, freelance jobs — as one continuous career story told newest first, so a visitor scrolling down travels backwards through time.

Everything lives on a single route, `/`, rendered by one client component. A visitor moves through it in this order:

1. **Hero** — her name set large, one sentence naming real campaigns, her email and LinkedIn, and her portrait, on dark.
2. **Intro** — one line on how to read the page, plus the note that `~` marks an unconfirmed date.
3. **Projects** — the body of the site. One section per project: context and period, a cover image or a sideways gallery of photos (with a badge if starred), a button to the campaign film if there is one, then organisation, title, summary, and any publication links. Projects run straight on from one another, separated by a hairline.
4. **Closing** — end of the timeline, and a mailto contact.
5. **Timeline rail** — fixed over the bottom of all of the above, running the full project list horizontally.

A deliberate rebuild — the previous site (`../portfolio1`, a fork of Bettina Sosa's portfolio) is a content source only. **Do not port code, components, or styling from it.**

## Stack

Next.js 16 App Router + TypeScript, plain CSS (no Tailwind), `output: 'export'` static build for GitHub Pages. No backend, no CMS, no API routes.

## Shape of the site

- Single vertical scroll, reverse-chronological: newest project at the top, oldest at the bottom.
- The project is the unit of content. University / Employment / Freelance / Personal are *attributes* of a project (`context`), not separate sections or sub-pages.
- A project card shows only context, period, photos, video button, organisation, title, summary, and publication links. The `contribution`, `duration` and `outcome` fields are still in `projects.ts` but are deliberately **not rendered** — labelled `dt`/`dd` rows made the page look like a generated template. Don't reinstate them.
- A fixed horizontal timeline rail at the bottom is the one signature interaction: it highlights the active project as you scroll and jumps to a project when clicked or tapped. Active tracking uses scroll position (not IntersectionObserver) because observer thresholds were unreliable on short mobile viewports.
- A project with a `gallery` shows `image` first, then the gallery photos, in one sideways scroller: arrows at either side with a mouse, swipe on touch screens (arrows hidden). It loops in both directions. A `video` adds a button under the photos that opens the film in a new tab; films are never embedded.
- Motion stays purposeful. No custom cursor, preloader, or layered parallax.

## Design

The frame carries no colour of its own: the campaign work is loud, so the page around it stays quiet and the only colour comes from the project images. **No accent colour.** Emphasis is inversion (paper on ink), never a tinted chip or a coloured highlight.

- **Palette** (custom properties in `app/globals.css`): `--paper #dfe1dc` (page), `--ink #191b19` (text, active states, badges), `--deep #20231f` (the dark hero and closing fields), `--muted #5f6964` (labels, secondary text), `--line` ink at 18% (hairlines).
- **Type**, loaded with `next/font` in `app/layout.tsx` and self-hosted in the static export:
  - **Archivo** (`--font-display`), set wide with `font-variation-settings: 'wdth' 116`, for everything structural: headings, labels, project meta, the rail, links in the hero and closing.
  - **Newsreader** (`--font-text`) for everything you read: hero sentence, summaries, publication links.
- **Hero**: the name is sized from its own column (`container-type: inline-size` and `cqi`), not from the viewport. "Bachaliashvili" can't wrap, so viewport units let it run into the portrait on desktop and off the screen on phones. Keep that if you resize it.
- **Projects** run on with a hairline between them and moderate padding; no cards, no gaps.
- **Galleries** use a fixed 4:3 frame and fit photos whole (`object-fit: contain`), because much of the artwork has lettering near its edges.
- **Rail**: items share the width on wide screens (118–200px each) and the rail scrolls horizontally once they no longer fit (phones use 140px items).

## Files

- `content/projects.ts` — all content, newest first. Add projects here.
- `components/Portfolio.tsx` — the page and the timeline rail logic.
- `components/ProjectMedia.tsx` — a project's photos, gallery arrows, and video button.
- `app/globals.css` — the entire visual system (palette, type, layout).
- `app/layout.tsx` — font loading and page metadata.
- `lib/basePath.ts` — `assetUrl()`, the base-path prefix for files in `public/`.
- `public/images/<project>/` — project imagery.

## Deployment

GitHub Actions builds the static export and publishes it to GitHub Pages (`.github/workflows/deploy.yml`, on push to `main`). Pages' repository setting **Source** must be **GitHub Actions**.

A project site is served from a sub-path (`/<repo>`), so the workflow passes `NEXT_PUBLIC_BASE_PATH` to the build. Next prefixes its own routes and bundles, but **anything referenced by a plain string in `public/` must go through `assetUrl()`** — an `<img src>`, a PDF link. A missing `assetUrl()` works locally and 404s only once deployed.

## Content caveat

Entries with `periodIsEstimated: true` (shown with a `~`) have placeholder dates that still need confirming — currently the four agency entries: UN Women, Radio Liberty, RAVI, and Hi App. The two Young Lions entries carry real dates taken from the award records. "Field Notes — Summer campaign sprint" is invented sample content, labelled `sample` in its period.

## Checks

`npm run dev` (port 3000). `npm run build` and `npm run lint` must both pass before any change is considered done.

`@next/next/no-img-element` is off in `eslint.config.mjs`: the site is a static export with `images: { unoptimized: true }`, so `next/image` has nothing to optimise.
