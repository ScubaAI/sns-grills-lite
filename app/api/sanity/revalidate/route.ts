import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

// ============================================
// 🔐 CONFIGURACIÓN DE SEGURIDAD
// ============================================

const SANITY_WEBHOOK_SECRET = process.env.SANITY_REVALIDATE_SECRET;

// Validación: el secreto debe estar configurado
if (!SANITY_WEBHOOK_SECRET) {
  console.warn('⚠️ SANITY_REVALIDATE_SECRET no está configurado. El webhook aceptará todas las peticiones (INSEGURO en producción).');
}

// ============================================
// 🎯 TIPOS DE PAYLOAD DE SANITY
// ============================================

interface SanityWebhookPayload {
  _type: string;
  _id: string;
  slug?: {
    current: string;
  };
  published?: boolean;
  previous?: {
    slug?: {
      current: string;
    };
  };
}

// ============================================
// 🗺️ MAPEO DE RUTAS POR TIPO DE DOCUMENTO
// ============================================

// Define qué rutas deben revalidarse cuando cambia un tipo de documento
const ROUTE_MAP: Record<string, (payload: SanityWebhookPayload) => string[]> = {
  // Productos: revalida catálogo, página del producto y homepage
  product: (payload) => {
    const slug = payload.slug?.current;
    const routes = ['/catalogo', '/']; // Siempre revalidar catálogo y home
    
    if (slug) {
      routes.push(`/catalogo/${slug}`);
      routes.push(`/cotizar/${slug}`);
    }
    
    // Si cambió el slug, también revalidar el anterior
    if (payload.previous?.slug?.current && payload.previous.slug.current !== slug) {
      routes.push(`/catalogo/${payload.previous.slug.current}`);
      routes.push(`/cotizar/${payload.previous.slug.current}`);
    }
    
    return routes;
  },

  // Categorías: revalida catálogo (con filtro) y homepage
  category: (payload) => {
    const slug = payload.slug?.current;
    const routes = ['/catalogo', '/'];
    
    if (slug) {
      routes.push(`/catalogo?category=${slug}`);
    }
    
    return routes;
  },

  // Blog: revalida listado de blog, artículo específico y homepage
  blogPost: (payload) => {
    const slug = payload.slug?.current;
    const routes = ['/blog', '/'];
    
    if (slug) {
      routes.push(`/blog/${slug}`);
    }
    
    if (payload.previous?.slug?.current && payload.previous.slug.current !== slug) {
      routes.push(`/blog/${payload.previous.slug.current}`);
    }
    
    return routes;
  },

  // Testimonios: revalida homepage (sección de testimonios)
  testimonial: () => ['/'],

  // Eventos: revalida homepage y listado de eventos
  event: (payload) => {
    const slug = payload.slug?.current;
    const routes = ['/', '/eventos'];
    
    if (slug) {
      routes.push(`/eventos/${slug}`);
    }
    
    return routes;
  },

  // FAQ: revalida homepage (si muestra FAQ) y página de asesoría
  faq: () => ['/', '/asesoria'],

  // Configuración del sitio: revalida TODO
  siteSettings: () => ['/', '/catalogo', '/blog', '/asesoria'],
};

// ============================================
// 🏗️ HANDLER PRINCIPAL (POST)
// ============================================

export async function POST(request: NextRequest) {
  try {
    // 1. Validar método HTTP
    if (request.method !== 'POST') {
      return NextResponse.json(
        { success: false, error: 'Método no permitido' },
        { status: 405 }
      );
    }

    // 2. Validar secreto de seguridad
    if (SANITY_WEBHOOK_SECRET) {
      const authHeader = request.headers.get('authorization');
      const bearerToken = authHeader?.replace('Bearer ', '');
      
      if (bearerToken !== SANITY_WEBHOOK_SECRET) {
        console.warn('⚠️ Intento de webhook con token inválido');
        return NextResponse.json(
          { success: false, error: 'Token no autorizado' },
          { status: 401 }
        );
      }
    }

    // 3. Parsear payload
    const payload: SanityWebhookPayload = await request.json();
    
    if (!payload._type) {
      return NextResponse.json(
        { success: false, error: 'Payload inválido: falta _type' },
        { status: 400 }
      );
    }

    console.log(`🔔 Webhook recibido: ${payload._type} (${payload._id})`);

    // 4. Determinar qué rutas revalidar
    const routeHandler = ROUTE_MAP[payload._type];
    
    if (!routeHandler) {
      console.log(`️ Tipo de documento "${payload._type}" no tiene rutas configuradas. Ignorando.`);
      return NextResponse.json({
        success: true,
        message: `Tipo "${payload._type}" recibido pero sin rutas configuradas`,
        revalidatedPaths: [],
      });
    }

    const pathsToRevalidate = routeHandler(payload);

    // 5. Ejecutar revalidación de rutas
    const revalidationResults = await Promise.allSettled(
      pathsToRevalidate.map(async (path) => {
        try {
          await revalidatePath(path);
          console.log(`✅ Revalidado: ${path}`);
          return { path, status: 'success' };
        } catch (error) {
          console.error(`❌ Error revalidando ${path}:`, error);
          return { path, status: 'error', error: String(error) };
        };
      })
    );

    // 6. Revalidar por tags (opcional, para ISR granular)
    // Si usas fetch({ next: { tags: ['products'] } }) en tus queries
    try {
      await revalidateTag(payload._type);
      console.log(`🏷️ Tag revalidado: ${payload._type}`);
    } catch (error) {
      console.error(`❌ Error revalidando tag ${payload._type}:`, error);
    }

    // 7. Respuesta final
    const successfulPaths = revalidationResults
      .filter((r) => r.status === 'fulfilled' && r.value.status === 'success')
      .map((r) => (r as PromiseFulfilledResult<{ path: string; status: string }>).value.path);

    const failedPaths = revalidationResults
      .filter((r) => r.status === 'rejected' || (r.status === 'fulfilled' && r.value.status === 'error'))
      .map((r) => {
        if (r.status === 'rejected') return { path: 'unknown', error: String(r.reason) };
        return (r as PromiseFulfilledResult<{ path: string; status: string; error?: string }>).value;
      });

    return NextResponse.json({
      success: true,
      message: `Revalidación completada para ${payload._type}`,
      documentId: payload._id,
      revalidatedPaths: successfulPaths,
      failedPaths: failedPaths.length > 0 ? failedPaths : undefined,
      totalPaths: pathsToRevalidate.length,
    });

  } catch (error) {
    console.error('❌ Error procesando webhook de Sanity:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Error interno del servidor',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// ============================================
// 🔍 HANDLER GET (Para testing manual)
// ============================================

export async function GET(request: NextRequest) {
  // Solo permitir en desarrollo o con token de prueba
  const testToken = request.nextUrl.searchParams.get('token');
  
  if (process.env.NODE_ENV === 'production' && testToken !== SANITY_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: 'Acceso denegado. Usa POST con el token correcto.' },
      { status: 403 }
    );
  }

  return NextResponse.json({
    message: 'Webhook de Sanity activo',
    endpoint: '/api/sanity/revalidate',
    method: 'POST',
    documentation: 'Envía un POST con el payload de Sanity para revalidar rutas ISR',
    examplePayload: {
      _type: 'product',
      _id: 'abc123',
      slug: { current: 'kamado-ceramico-21' },
      published: true,
    },
    configuredTypes: Object.keys(ROUTE_MAP),
  });
}