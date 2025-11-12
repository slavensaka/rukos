import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { verifySession } from '@/lib/auth';

// GET all projects
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const archived = searchParams.get('archived');
    const includeArchived = searchParams.get('includeArchived');

    let query = supabaseAdmin
      .from('Project')
      .select('*')
      .order('order', { ascending: true });

    // By default, exclude archived projects unless specifically requested
    if (includeArchived !== 'true') {
      if (archived === 'true') {
        query = query.eq('archived', true);
      } else {
        query = query.eq('archived', false);
      }
    }

    if (category) {
      query = query.eq('category', category);
    }

    if (featured === 'true') {
      query = query.eq('featured', true);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST new project (admin only)
export async function POST(request: NextRequest) {
  try {
    const isAuthenticated = await verifySession();

    if (!isAuthenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      title,
      titleHr,
      slug,
      description,
      descriptionHr,
      coverImage,
      media,
      contentBlocks,
      category,
      year,
      client,
      featured,
      order,
    } = body;

    // Validate required fields
    if (!title || !slug || !coverImage) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('Project')
      .insert([
        {
          title,
          titleHr,
          slug,
          description,
          descriptionHr,
          coverImage,
          media,
          contentBlocks,
          category,
          year,
          client,
          featured: featured || false,
          archived: false,
          order: order || 1,
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
