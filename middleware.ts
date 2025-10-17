import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Check if the request is for a protected route
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // Check if user is authenticated by looking for the auth token in cookies
    const currentUser = request.cookies.get('tripmate_current_user');
    
    if (!currentUser) {
      // Redirect to sign in page if not authenticated
      return NextResponse.redirect(new URL('/auth/signin', request.url));
    }
  }

  // If accessing auth pages while already authenticated, redirect to dashboard
  if (request.nextUrl.pathname.startsWith('/auth/')) {
    const currentUser = request.cookies.get('tripmate_current_user');
    
    if (currentUser) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/auth/:path*'
  ]
};
