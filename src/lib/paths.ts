// The site may deploy to a user page (`/`) or a project page (`/repo-name`).
// Astro does not rewrite arbitrary hrefs, so every internal link goes through
// `href()` to pick up the configured base.
const raw = import.meta.env.BASE_URL;

export const base = raw.endsWith('/') ? raw : `${raw}/`;

export function href(path = ''): string {
  const clean = path.replace(/^\/+/, '');
  return clean ? `${base}${clean}` : base;
}
