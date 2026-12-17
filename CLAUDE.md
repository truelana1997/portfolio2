# portfolio-v2

The personal portfolio of Lana Bachaliashvili, a PR and account manager. It presents her work — agency campaigns, award entries, university design projects, freelance jobs — as one continuous career story told newest first, so a visitor scrolling down travels backwards through time.

Everything lives on a single route, `/`, rendered by one client component. A visitor moves through it in this order:

1. **Hero** — her name, what she does, and a positioning line, set full-bleed on dark.
2. **Intro** — one line on how to read the page, plus the note that `~` marks an unconfirmed date.
3. **Projects** — the body of the site. One section per project: context and period, a cover image (with a ✦ badge if starred), then organisation, title, summary, and a detail list of contribution, duration, outcome, and any publications. Consecutive projects are separated by a labelled gap marking the time between them.
4. **Closing** — end of the timeline, and a mailto contact.
5. **Timeline rail** — fixed over the bottom of all of the above, running the full project list horizontally.

A deliberate rebuild — the previous site (`../portfolio1`, a fork of Bettina Sosa's portfolio) is a content source only. **Do not port code, components, or styling from it.**

## Stack

Next.js 16 App Router + TypeScript, plain CSS (no Tailwind), `output: 'export'` static build for GitHub Pages. No backend, no CMS, no API routes.

## Shape of the site

- Single vertical scroll, reverse-chronological: newest project at the top, oldest at the bottom.
- The project is the unit of content. University / Employment / Freelance / Personal are *attributes* of a project (`context`), not separate sections or sub-pages.
- Periods with no project appear as visible, labelled gaps between sections.
- A fixed horizontal timeline rail at the bottom is the one signature interaction: it highlights the active project as you scroll and jumps to a project when clicked or tapped. Active tracking uses scroll position (not IntersectionObserver) because observer thresholds were unreliable on short mobile viewports.
- Motion stays purposeful. No custom cursor, preloader, or layered parallax.

## Files

- `content/projects.ts` — all content, newest first. Add projects here.
- `components/Portfolio.tsx` — the page and the timeline rail logic.
- `app/globals.css` — the entire visual system.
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
