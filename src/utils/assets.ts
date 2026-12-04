/**
 * Resolves a path inside the `public/` directory so it loads reliably
 * both in local development (`/`), custom domains (`/`), and
 * GitHub Pages repository subpaths (`/your-repo-name/`).
 */
export function assetUrl(relativePath: string): string {
  const cleanPath = relativePath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${cleanPath}`;
}
