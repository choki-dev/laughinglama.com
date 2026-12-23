// The site can live at the root of a domain (laughinglama.com/) or inside a
// folder (choki-dev.github.io/laughinglama.com/). Every internal link and image
// path goes through withBase() so it works in both places.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string) => base + path;

/** Page path without the folder or a trailing slash, e.g. '/about' */
export const withoutBase = (pathname: string) =>
  (pathname.startsWith(base) ? pathname.slice(base.length) : pathname).replace(/\/$/, '') || '/';
