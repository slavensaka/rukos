import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Public client for frontend (read-only operations)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client for server-side operations (full access)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// Database types
export interface ContentBlock {
  id: string;
  type: 'image' | 'text';
  content: string;
  contentHr?: string;
  caption?: string;
  captionHr?: string;
}

export interface Project {
  id: string;
  title: string;
  titleHr?: string | null;
  slug: string;
  description?: string | null;
  descriptionHr?: string | null;
  coverImage: string;
  media?: string[] | null;
  contentBlocks?: ContentBlock[] | null;
  category?: string | null;
  year?: string | null;
  client?: string | null;
  clientHr?: string | null;
  featured: boolean;
  archived: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}
