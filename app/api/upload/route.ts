import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';
import sharp from 'sharp';

const BUCKET_NAME = 'project-images';

export async function POST(request: NextRequest) {
  try {
    console.log('[Upload API] Starting upload request...');

    const isAuthenticated = await verifySession();
    console.log('[Upload API] Authentication:', isAuthenticated ? 'OK' : 'FAILED');

    if (!isAuthenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const slug = formData.get('slug') as string;

    console.log('[Upload API] File:', file?.name, file?.size, file?.type);
    console.log('[Upload API] Slug:', slug);

    if (!file) {
      console.error('[Upload API] No file provided');
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!slug) {
      console.error('[Upload API] No slug provided');
      return NextResponse.json({ error: 'No slug provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    console.log('[Upload API] Buffer size:', buffer.length, 'bytes');

    // Generate unique filename (always .webp)
    const timestamp = Date.now();
    const originalNameWithoutExt = file.name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${timestamp}_${originalNameWithoutExt}.webp`;

    // Storage path: slug/slike/filename.webp
    const storagePath = `${slug}/slike/${filename}`;

    // Optimize and convert to WebP
    console.log('[Upload API] Converting to WebP...');
    const optimizedBuffer = await sharp(buffer)
      .resize(2400, 2400, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({
        quality: 85,
        effort: 6,
      })
      .toBuffer();

    console.log('[Upload API] Optimized size:', optimizedBuffer.length, 'bytes');
    console.log('[Upload API] Storage path:', storagePath);

    // Upload to Supabase Storage
    const { data, error } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .upload(storagePath, optimizedBuffer, {
        contentType: 'image/webp',
        upsert: false,
        cacheControl: '31536000', // 1 year
      });

    if (error) {
      console.error('[Upload API] Supabase upload error:', error);
      return NextResponse.json(
        { error: 'Failed to upload to storage', details: error.message },
        { status: 500 }
      );
    }

    console.log('[Upload API] Upload successful:', data.path);

    // Get public URL
    const { data: urlData } = supabaseAdmin.storage
      .from(BUCKET_NAME)
      .getPublicUrl(storagePath);

    console.log('[Upload API] Public URL:', urlData.publicUrl);

    return NextResponse.json({ url: urlData.publicUrl });
  } catch (error) {
    console.error('[Upload API] Upload error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Failed to upload file', details: errorMessage },
      { status: 500 }
    );
  }
}
