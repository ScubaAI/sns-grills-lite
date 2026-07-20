import { NextRequest, NextResponse } from 'next/server';
import { draftMode } from 'next/headers';
import { timingSafeEqual } from 'crypto';

/**
 * Sanity Draft Mode Enable (Legacy Endpoint)
 * 
 * Este endpoint se usa para activar draft mode desde el Sanity Studio
 * mediante un link de preview. REQUIERE:
 * - Secreto configurado en servidor (no puede ser undefined)
 * - Comparación timing-safe
 * - Validación de redirect URL para evitar open redirects
 */

// Lista blanca de dominios permitidos para redirect
const ALLOWED_REDIRECT_HOSTS = [
  'localhost',
  'snsgrillsmerida.com',
  'www.snsgrillsmerida.com',
  process.env.NEXT_PUBLIC_APP_URL 
    ? new URL(process.env.NEXT_PUBLIC_APP_URL).hostname 
    : null,
].filter(Boolean) as string[];

export async function GET(request: NextRequest) {
  try {
    // 1. VALIDACIÓN CRÍTICA: El secreto DEBE existir en producción
    const previewSecret = process.env.SANITY_DRAFT_SECRET 
      ?? process.env.PREVIEW_SECRET;
    
    if (!previewSecret) {
      console.error('[Draft Enable] SANITY_DRAFT_SECRET no configurado');
      return NextResponse.json(
        { error: 'Server misconfigured: missing preview secret' },
        { status: 500 }
      );
    }

    // 2. Extraer parámetros de la URL
    const { searchParams } = new URL(request.url);
    const secret = searchParams.get('secret') ?? '';
    const slug = searchParams.get('slug') ?? '/';
    const documentType = searchParams.get('documentType') ?? 'page';

    // 3. Validar longitud del secreto recibido (pre-check rápido)
    if (!secret || secret.length !== previewSecret.length) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    // 4. Comparación TIMING-SAFE (previene timing attacks)
    const secretBuffer = Buffer.from(secret, 'utf-8');
    const expectedBuffer = Buffer.from(previewSecret, 'utf-8');

    let isValid = false;
    try {
      isValid = timingSafeEqual(secretBuffer, expectedBuffer);
    } catch {
      isValid = false;
    }

    if (!isValid) {
      console.warn('[Draft Enable] Intento con token inválido');
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    // 5. Validar que el slug sea seguro (previene open redirect)
    if (!slug.startsWith('/')) {
      return NextResponse.json(
        { error: 'Invalid slug' },
        { status: 400 }
      );
    }

    // 6. Activar draft mode
    const draft = await draftMode();
    draft.enable();

    // 7. Construir URL de redirect segura
    const redirectUrl = new URL(slug, request.url);
    
    // Validar host del redirect
    if (!ALLOWED_REDIRECT_HOSTS.includes(redirectUrl.hostname)) {
      console.error('[Draft Enable] Redirect host no permitido:', redirectUrl.hostname);
      return NextResponse.json(
        { error: 'Invalid redirect target' },
        { status: 400 }
      );
    }

    // 8. Redirect con cookie de draft mode establecida
    const response = NextResponse.redirect(redirectUrl);
    
    // Cookie de draft mode (Next.js la maneja, pero agregamos flags de seguridad)
    response.cookies.set({
      name: '__sanity_draft',
      value: '1',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60, // 1 hora
    });

    return response;
  } catch (error) {
    console.error('[Draft Enable] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}