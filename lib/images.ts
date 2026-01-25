/**
 * Image URL utilities for handling local and CDN paths
 */

// Commit hash where project images exist (before removal from Git)
const CDN_COMMIT = 'de36bfe';
const CDN_BASE = `https://cdn.jsdelivr.net/gh/slavensaka/rukos@${CDN_COMMIT}/public`;

/**
 * Converts local image path to CDN URL for production, or returns local path for development
 * @param path - Image path (e.g., "/projects/home_power/slike/image.jpg")
 * @returns CDN URL in production, local path in development
 */
export function getImageUrl(path: string | null | undefined): string {
  if (!path) return '';

  // If already a full URL, return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  // Only use local paths on localhost
  // If window is undefined (SSR), default to CDN (production)
  // If window exists, check if we're on localhost
  const isLocalhost = typeof window !== 'undefined' && (
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname.startsWith('192.168.')
  );

  console.log('[getImageUrl]', {
    path,
    isLocalhost,
    windowExists: typeof window !== 'undefined',
    hostname: typeof window !== 'undefined' ? window.location.hostname : 'SSR'
  });

  // Use CDN for all non-localhost environments (including SSR)
  if (!isLocalhost && path.startsWith('/projects/')) {
    const cdnUrl = `${CDN_BASE}${path}`;
    console.log('[getImageUrl] Returning CDN:', cdnUrl);
    return cdnUrl;
  }

  // Return local path only for localhost
  console.log('[getImageUrl] Returning local:', path);
  return path;
}

/**
 * Batch converts multiple image URLs
 */
export function getImageUrls(paths: (string | null | undefined)[]): string[] {
  return paths.map(getImageUrl);
}
