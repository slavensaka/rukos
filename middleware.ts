import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySession } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /supreme routes (except login page)
  if (pathname.startsWith('/supreme') && pathname !== '/supreme/login') {
    const isAuthenticated = await verifySession();

    if (!isAuthenticated) {
      return NextResponse.redirect(new URL('/supreme/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/supreme/:path*'],
};
