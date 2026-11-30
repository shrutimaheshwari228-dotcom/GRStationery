/**
 * Resolves local asset paths with Vite's BASE_URL so assets load correctly
 * whether running locally or hosted on GitHub Pages subpaths.
 */
export function getAssetUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${cleanPath}`;
}

/**
 * Rewrites relative `/assets/...` sources inside rich HTML blog content
 * so inline images load correctly under Vite's BASE_URL (e.g. GitHub Pages).
 */
export function resolveHtmlAssetUrls(html) {
  if (!html) return '';
  return String(html).replace(
    /(src\s*=\s*["'])\/(assets\/[^"']+)(["'])/gi,
    (_, prefix, assetPath, suffix) => `${prefix}${getAssetUrl(assetPath)}${suffix}`
  );
}
