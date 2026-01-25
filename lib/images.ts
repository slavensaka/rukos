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

  // Always use CDN for /projects/ paths - localhost has images locally, production uses CDN
  if (path.startsWith('/projects/')) {
    // Check if we're NOT on localhost
    const isLocalhost = typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
       window.location.hostname === '127.0.0.1');

    // Use CDN everywhere except localhost
    if (!isLocalhost) {
      return `${CDN_BASE}${path}`;
    }
  }

  return path;
}

/**
 * Batch converts multiple image URLs
 */
export function getImageUrls(paths: (string | null | undefined)[]): string[] {
  return paths.map(getImageUrl);
}
