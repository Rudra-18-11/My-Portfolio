/**
 * Resolves a public asset path against Vite's configured base URL so assets work
 * both at root (`/`) and on subpath hosts like GitHub Pages (`/My-Portfolio/`).
 */
export function assetUrl(path: string): string {
  const normalized = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${normalized}`
}
