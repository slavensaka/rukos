import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';

const BUCKET_NAME = 'project-images';

export async function GET(request: NextRequest) {
  try {
    const isAuthenticated = await verifySession();
    if (!isAuthenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
    }

    // List all files in {slug}/slike/ directory
    const path = `${slug}/slike`;

    const { data: files, error } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .list(path, {
        limit: 100,
        offset: 0,
        sortBy: { column: 'created_at', order: 'desc' }
      });

    if (error) {
      console.error('[List Images API] Error listing files:', error);
      return NextResponse.json(
        { error: 'Failed to list images', details: error.message },
        { status: 500 }
      );
    }

    // Filter only image files and get public URLs
    const images = files
      .filter(file => file.name.match(/\.(webp|jpg|jpeg|png|gif)$/i))
      .map(file => {
        const storagePath = `${path}/${file.name}`;
        const { data: urlData } = supabaseAdmin.storage
          .from(BUCKET_NAME)
          .getPublicUrl(storagePath);

        return {
          name: file.name,
          url: urlData.publicUrl,
          path: storagePath,
          size: file.metadata?.size || 0,
          createdAt: file.created_at
        };
      });

    return NextResponse.json({ images });
  } catch (error) {
    console.error('[List Images API] Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Failed to list images', details: errorMessage },
      { status: 500 }
    );
  }
}
