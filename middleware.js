import { NextResponse } from 'next/server';

export function middleware(req) {
  const isAuth = req.cookies.get('admin_auth');
  if (req.nextUrl.pathname.startsWith('/admin/orders') && !isAuth) {
    return NextResponse.redirect(new URL('/admin/login', req.url));
  }
  return NextResponse.next();
}