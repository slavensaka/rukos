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

  // Detect development environment
  // During SSR: check NODE_ENV
  // During client-side: check hostname
  const isDevelopment = typeof window === 'undefined'
    ? process.env.NODE_ENV === 'development'
    : (window.location.hostname === 'localhost' ||
       window.location.hostname === '127.0.0.1' ||
       window.location.hostname.startsWith('192.168.'));

  // Use local paths in development, CDN in production
  if (!isDevelopment && path.startsWith('/projects/')) {
    return `${CDN_BASE}${path}`;
  }

  // Return local path for development
  return path;
}

/**
 * Batch converts multiple image URLs
 */
export function getImageUrls(paths: (string | null | undefined)[]): string[] {
  return paths.map(getImageUrl);
}
