// On GitHub Pages a project site is served from https://<user>.github.io/<repo>,
// so the whole site sits under a sub-path. Next applies `basePath` to routes and
// to its own bundles, but anything in `public/` is referenced by a plain string
// — an <img src> or a link to a PDF — and has to be prefixed by hand.
//
// The value is inlined at build time, so it must be set when `next build` runs.
// The Pages workflow passes it; locally it is empty and every path stays as-is.
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');

/** Prefix a path under `public/` with the base path the site is deployed at. */
export function assetUrl(path: string) {
  return `${basePath}${path}`;
}
