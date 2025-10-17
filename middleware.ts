/**
 * 🧠 MIDDLEWARE
 * 
 * Le middleware s'exécute AVANT chaque requête
 * Permet:
 * - Authentification
 * - Redirections
 * - Géolocalisation
 * - Rate limiting
 * 
 * S'exécute à la "edge" pour une latence minimale
 */

import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Exemple 1: Logger les requêtes
  console.log(`[Middleware] ${request.method} ${request.nextUrl.pathname}`);

  // Exemple 2: Ajouter un header de sécurité
  const response = NextResponse.next();
  response.headers.set('X-Custom-Header', 'Next.js Middleware Demo');

  // Exemple 3: Redirection basée sur le chemin
  if (request.nextUrl.pathname === '/protected' && !request.cookies.get('authenticated')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return response;
}

// Configuration: sur quels chemins appliquer le middleware
export const config = {
  matcher: [
    /*
     * Match tous les chemins sauf:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
