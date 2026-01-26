import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';

const BUCKET_NAME = 'project-images';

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

    // Check if it's a Supabase Storage URL
    if (imageUrl.includes('supabase.co/storage')) {
      // Extract storage path from Supabase Storage URL
      // Example: https://xxx.supabase.co/storage/v1/object/public/project-images/slug/slike/image.webp
      const urlParts = imageUrl.split('/storage/v1/object/public/project-images/');

      if (urlParts.length < 2) {
        return NextResponse.json({ error: 'Invalid Supabase Storage URL' }, { status: 400 });
      }

      const storagePath = urlParts[1];

      // Delete from Supabase Storage
      const { error } = await supabaseAdmin.storage
        .from(BUCKET_NAME)
        .remove([storagePath]);

      if (error) {
        console.error('Supabase delete error:', error);
        return NextResponse.json(
          { error: 'Failed to delete from storage', details: error.message },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Image deleted successfully from Supabase Storage'
      });
    }

    // Legacy: Handle old local paths (for backward compatibility)
    return NextResponse.json({
      success: true,
      message: 'Image URL is not in Supabase Storage, skipping deletion'
    });

  } catch (error) {
    console.error('Delete image error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json(
      { error: 'Failed to delete image', details: errorMessage },
      { status: 500 }
    );
  }
}
