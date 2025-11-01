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

    // Check if file exists and delete it
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return NextResponse.json({ success: true, message: 'Image deleted' });
    } else {
      return NextResponse.json({ success: true, message: 'Image not found (already deleted)' });
    }
  } catch (error) {
    console.error('Delete image error:', error);
    return NextResponse.json(
      { error: 'Failed to delete image' },
      { status: 500 }
    );
  }
}
