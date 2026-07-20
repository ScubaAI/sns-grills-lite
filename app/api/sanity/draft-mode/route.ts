import { NextRequest, NextResponse } from 'next/server';
import { draftMode } from 'next/headers';
import { timingSafeEqual } from 'crypto';

/**
 * Sanity Draft Mode Handler
 * 
 * Controla la activación/desactivación del modo preview de Sanity.
 * REQUIERE autenticación para evitar que actores externos
 * habiliten draft mode en rutas arbitrarias.
 */

// GET: Consulta el estado actual de draft mode
export async function GET() {
  const draft = await draftMode();
  return NextResponse.json({ 
    enabled: draft.isEnabled 
  });
}

// POST: Activa o desactiva draft mode
export async function POST(request: NextRequest) {
  try {
    // 1. Validar secreto del servidor
    const draftSecret = process.env.SANITY_DRAFT_SECRET;
    if (!draftSecret) {
      console.error('[Sanity Draft] SANITY_DRAFT_SECRET no configurado');
      return NextResponse.json(
        { error: 'Server misconfigured' },
        { status: 500 }
      );
    }

    // 2. Validar token (soporta Bearer header y body JSON)
    let providedToken: string | null = null;

    // Opción A: Bearer token en header
    const authHeader = request.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      providedToken = authHeader.substring(7);
    }

    // Opción B: Token en body (para compatibilidad con Sanity Studio)
    if (!providedToken) {
      const body = await request.json().catch(() => null);
      providedToken = body?.token ?? null;
    }

    if (!providedToken) {
      return NextResponse.json(
        { error: 'Missing authentication token' },
        { status: 401 }
      );
    }

    // 3. Comparación timing-safe
    if (!timingSafeCompare(providedToken, draftSecret)) {
      console.warn('[Sanity Draft] Token inválido recibido');
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    // 4. Ejecutar la acción solicitada
    const draft = await draftMode();
    const { action } = await request.json().catch(() => ({ action: 'enable' }));

    if (action === 'disable') {
      draft.disable();
      return NextResponse.json({ ok: true, enabled: false });
    }

    // Por defecto: habilitar
    draft.enable();
    return NextResponse.json({ ok: true, enabled: true });
  } catch (error) {
    console.error('[Sanity Draft] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Comparación timing-safe
 */
function timingSafeCompare(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  try {
    return timingSafeEqual(bufA, bufB);
  } catch {
    return false;
  }
}