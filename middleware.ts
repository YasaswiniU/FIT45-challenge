import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED = ["/dashboard", "/history", "/leaderboard", "/admin"];

export function middleware(req: NextRequest) {
  const url = new URL(req.nextUrl);
  const path = url.pathname;

  // Find the Supabase auth cookie
  const authCookie = Array.from(req.cookies.getAll()).find(c => 
    c.name.startsWith('sb-') && c.name.endsWith('-auth-token')
  );

  // protect protected routes
  if (PROTECTED.some(p => path.startsWith(p)) && !authCookie) {
    const login = new URL("/", req.url);
    return NextResponse.redirect(login);
  }

  // Additional admin route protection
  if (path.startsWith('/admin')) {
    if (!authCookie?.value) return NextResponse.redirect(new URL('/', req.url));
    
    try {
      const payload = JSON.parse(atob(authCookie.value.split('.')[1]));
      if (payload.user_metadata?.role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    } catch (e) {
      return NextResponse.redirect(new URL('/', req.url));
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/history/:path*", "/leaderboard/:path*", "/admin/:path*"]
};