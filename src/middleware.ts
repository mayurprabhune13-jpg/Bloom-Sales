import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ROLE_HOME: Record<string, string> = {
  SuperAdmin: '/superadmin',
  OrgAdmin: '/orgadmin',
  Manager: '/dashboard',
  Salesperson: '/app',
  Retailer: '/retailer',
  Distributor: '/distributor',
};

const PROTECTED_PREFIXES = ['/app', '/dashboard', '/retailer', '/distributor', '/superadmin', '/orgadmin'];

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value;
  const { pathname } = request.nextUrl;

  // Check if this is a protected route
  const isProtected = PROTECTED_PREFIXES.some(p => pathname.startsWith(p));

  if (isProtected) {
    if (!session) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
      const { role } = JSON.parse(session);

      // Route-to-role mapping
      const routeRoleMap: Record<string, string> = {
        '/superadmin': 'SuperAdmin',
        '/orgadmin': 'OrgAdmin',
        '/dashboard': 'Manager',
        '/app': 'Salesperson',
        '/retailer': 'Retailer',
        '/distributor': 'Distributor',
      };

      // Check if user is accessing the correct route for their role
      for (const [prefix, requiredRole] of Object.entries(routeRoleMap)) {
        if (pathname.startsWith(prefix) && role !== requiredRole) {
          const dest = ROLE_HOME[role] || '/login';
          return NextResponse.redirect(new URL(dest, request.url));
        }
      }
    } catch {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Redirect root
  if (pathname === '/') {
    if (!session) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    try {
      const { role } = JSON.parse(session);
      const dest = ROLE_HOME[role] || '/login';
      return NextResponse.redirect(new URL(dest, request.url));
    } catch {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/login', '/app/:path*', '/dashboard/:path*', '/retailer/:path*', '/distributor/:path*', '/superadmin/:path*', '/orgadmin/:path*'],
};
