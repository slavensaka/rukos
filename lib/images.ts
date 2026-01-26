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
    // On localhost, use local paths (images exist locally in public/projects/)
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return path;
      }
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
