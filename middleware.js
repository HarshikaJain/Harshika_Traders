import { NextResponse } from 'next/server';

export function middleware(request) {
  // This log will appear in your VS Code terminal
  console.log("Middleware is running for:", request.nextUrl.pathname);

  const { pathname } = request.nextUrl;
  const isAuthenticated = request.cookies.get('admin_authenticated');

  // Allow login page and API
  if (pathname.startsWith('/admin/login') || pathname.startsWith('/api/login')) {
    return NextResponse.next();
  }

  // Strict protection
  if (pathname.startsWith('/admin')) {
    if (isAuthenticated?.value !== 'true') {
      console.log("Not authenticated, redirecting...");
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

// Force the matcher to be exact
export const config = {
  matcher: ['/admin/:path*'],
};