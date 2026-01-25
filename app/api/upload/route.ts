import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/auth';
import { mkdir } from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

export async function POST(request: NextRequest) {
  try {
    const isAuthenticated = await verifySession();

    if (!isAuthenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const slug = formData.get('slug') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!slug) {
      return NextResponse.json({ error: 'No slug provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create project directory with 'slike' subfolder if it doesn't exist
    const projectDir = path.join(process.cwd(), 'public', 'projects', slug, 'slike');
    await mkdir(projectDir, { recursive: true });

    // Generate unique filename (always .webp)
    const timestamp = Date.now();
    const originalNameWithoutExt = file.name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${timestamp}_${originalNameWithoutExt}.webp`;
    const filepath = path.join(projectDir, filename);

    // Optimize and convert to WebP
    await sharp(buffer)
      .resize(2400, 2400, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({
        quality: 85,
        effort: 6,
      })
      .toFile(filepath);

    // Return public URL
    const publicUrl = `/projects/${slug}/slike/${filename}`;

    return NextResponse.json({ url: publicUrl });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to upload file' },
      { status: 500 }
    );
  }
}
