// Prefix a site path with the base path, so links work locally and on GitHub Pages.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => (path.startsWith('http') || path.startsWith('#') ? path : `${base}${path}`);
