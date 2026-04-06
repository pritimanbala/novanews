import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // For now, allow all routes since authentication is handled by external backend
  // You can add custom logic here if needed for your external auth system
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
