import { draftMode } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

// ============================================
// 🔐 CONFIGURACIÓN
// ============================================

const PREVIEW_SECRET = process.env.SANITY_PREVIEW_SECRET;

if (!PREVIEW_SECRET) {
  console.warn('️ SANITY_PREVIEW_SECRET no está configurado. Draft mode estará deshabilitado.');
}

// ============================================
// 🏗️ HANDLER PRINCIPAL
// ============================================

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug');
  const type = searchParams.get('type') || 'product';

  // 1. Validar secreto
  if (secret !== PREVIEW_SECRET) {
    return NextResponse.json(
      { error: 'Token de preview inválido' },
      { status: 401 }
    );
  }

  // 2. Activar draft mode
  const draft = await draftMode();
  draft.enable();

  // 3. Redirigir a la página correspondiente
  let redirectPath = '/';
  
  switch (type) {
    case 'product':
      redirectPath = slug ? `/catalogo/${slug}` : '/catalogo';
      break;
    case 'blogPost':
      redirectPath = slug ? `/blog/${slug}` : '/blog';
      break;
    case 'event':
      redirectPath = slug ? `/eventos/${slug}` : '/eventos';
      break;
    default:
      redirectPath = '/';
  }

  return NextResponse.redirect(new URL(redirectPath, request.url));
}
