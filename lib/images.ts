/**
 * Image URL utilities for handling local and CDN paths
 */

// Commit hash where project images exist (before removal from Git)
const CDN_COMMIT = 'de36bfe';
const CDN_BASE = `https://cdn.jsdelivr.net/gh/slavensaka/rukos@${CDN_COMMIT}/public`;

/**
 * Converts local image path to CDN URL
 * @param path - Image path (e.g., "/projects/home_power/slike/image.jpg")
 * @returns CDN URL for project images
 */
export function getImageUrl(path: string | null | undefined): string {
  if (!path) return '';

  // If already a full URL, return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  // For project images
  if (path.startsWith('/projects/')) {
    // On localhost, use local paths (images exist locally in public/projects/)
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return path;
      }
    }

    // On production (Vercel), use CDN (images not deployed to Vercel)
    return `${CDN_BASE}${path}`;
  }

  return path;
}

/**
 * Batch converts multiple image URLs
 */
export function getImageUrls(paths: (string | null | undefined)[]): string[] {
  return paths.map(getImageUrl);
}
