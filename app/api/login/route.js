import { NextResponse } from 'next/server';

export async function POST(request) {
  const { password } = await request.json();

  if (password === process.env.ADMIN_PASSWORD) {
    const response = NextResponse.json({ success: true });
    
    // IMPORTANT: Ensure path is '/'
    response.cookies.set('admin_authenticated', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 86400, // 24 hours
      path: '/',     // This allows the middleware to see it everywhere
    });
    
    return response;
  }
  return NextResponse.json({ success: false }, { status: 401 });
}