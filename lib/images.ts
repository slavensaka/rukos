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

  // Check if we're on Vercel production (using window.location on client side)
  const isProduction = typeof window !== 'undefined'
    ? window.location.hostname.includes('vercel.app') || window.location.hostname === 'rukos.vercel.app'
    : process.env.VERCEL_ENV === 'production';

  // For production (Vercel), convert local paths to CDN URLs
  if (isProduction && path.startsWith('/projects/')) {
    return `${CDN_BASE}${path}`;
  }

  // For development/localhost, return local path
  return path;
}

/**
 * Batch converts multiple image URLs
 */
export function getImageUrls(paths: (string | null | undefined)[]): string[] {
  return paths.map(getImageUrl);
}
