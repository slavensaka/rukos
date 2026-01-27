/**
 * Image URL utilities for handling Supabase Storage paths
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ooddtraurvxvsxpqectb.supabase.co';
const SUPABASE_STORAGE_BASE = `${SUPABASE_URL}/storage/v1/object/public/project-images`;

/**
 * Converts local image path to Supabase Storage URL
 * @param path - Image path (e.g., "/projects/home_power/slike/image.jpg") or full Supabase URL
 * @returns Supabase Storage URL for project images
 */
export function getImageUrl(path: string | null | undefined): string {
  if (!path) return '';

  // If already a full URL (Supabase Storage or external), return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  // For legacy project images with relative paths
  if (path.startsWith('/projects/')) {
    // Check if we're in development/localhost environment
    // Use NODE_ENV for server-side, window.location for client-side
    const isLocalhost =
      process.env.NODE_ENV === 'development' ||
      (typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' ||
         window.location.hostname === '127.0.0.1'));

    // On localhost, use local paths (images exist locally in public/projects/)
    if (isLocalhost) {
      return path;
    }

    // On production, convert to Supabase Storage URL
    // Remove leading '/projects/' and convert to storage path
    const storagePath = path.replace('/projects/', '');
    return `${SUPABASE_STORAGE_BASE}/${storagePath}`;
  }

  return path;
}

/**
 * Batch converts multiple image URLs
 */
export function getImageUrls(paths: (string | null | undefined)[]): string[] {
  return paths.map(getImageUrl);
}

/**
 * Strips HTML tags from URLs that may have been accidentally wrapped
 * Example: "<p>https://example.com/image.jpg</p>" -> "https://example.com/image.jpg"
 */
export function sanitizeImageUrl(url: string | null | undefined): string {
  if (!url) return '';

  // Remove HTML tags
  const withoutTags = url.replace(/<[^>]*>/g, '').trim();

  // Decode HTML entities
  const decoded = withoutTags
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");

  return decoded;
}
