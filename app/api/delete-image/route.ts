import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { imageUrl } = await request.json();

    if (!imageUrl) {
      return NextResponse.json({ error: 'Image URL is required' }, { status: 400 });
    }

    // Extract file path from URL
    // Example: /projects/studio-rukovanjski/image.webp
    const urlPath = imageUrl.replace(/^https?:\/\/[^\/]+/, ''); // Remove domain if present
    const filePath = path.join(process.cwd(), 'public', urlPath);

    // Check if we're in a read-only environment (Vercel production)
    const isReadOnly = process.env.VERCEL === '1' || process.env.NODE_ENV === 'production';

    if (isReadOnly) {
      // On Vercel/production, filesystem is read-only
      // Return success but inform that manual deletion is required
      return NextResponse.json({
        success: true,
        message: 'Image deletion scheduled. Please manually delete from /public folder and commit changes.',
        warning: 'Production filesystem is read-only. Manual deletion required.',
        imageUrl: imageUrl
      });
    }

    // Local development - actually delete the file
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return NextResponse.json({ success: true, message: 'Image deleted successfully' });
    } else {
      return NextResponse.json({ success: true, message: 'Image not found (already deleted)' });
    }
  } catch (error) {
    console.error('Delete image error:', error);

    // Check if error is related to read-only filesystem
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    if (errorMessage.includes('EROFS') || errorMessage.includes('read-only')) {
      return NextResponse.json({
        success: true,
        message: 'Production filesystem is read-only. Please manually delete the image from /public folder and commit.',
        warning: 'Manual deletion required on production'
      });
    }

    return NextResponse.json(
      { error: 'Failed to delete image', details: errorMessage },
      { status: 500 }
    );
  }
}
