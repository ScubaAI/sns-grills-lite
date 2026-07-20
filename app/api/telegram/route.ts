import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';

/**
 * Telegram Webhook Handler
 * 
 * Este endpoint recibe notificaciones de Telegram.
 * REQUIERE autenticación vía Bearer token para evitar:
 * - Spam de peticiones no autorizadas
 * - Uso como relay para ataques
 * - Manipulación de estado de órdenes
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Validar que exista el secreto configurado
    const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error('[Telegram Webhook] TELEGRAM_WEBHOOK_SECRET no configurado');
      return NextResponse.json(
        { error: 'Server misconfigured' },
        { status: 500 }
      );
    }

    // 2. Extraer y validar el token del header Authorization
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: 'Missing authorization' },
        { status: 401 }
      );
    }

    // 3. Comparación timing-safe para evitar timing attacks
    const isValid = timingSafeCompare(token, webhookSecret);
    if (!isValid) {
      console.warn('[Telegram Webhook] Intento de acceso no autorizado');
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // 4. Procesar el payload de Telegram
    const payload = await request.json();
    
    // TODO: Implementar lógica de procesamiento de webhooks
    // - Verificar tipo de update (message, callback_query, etc.)
    // - Actualizar estado de órdenes si aplica
    // - Enviar notificaciones internas

    console.log('[Telegram Webhook] Payload recibido:', {
      update_id: payload.update_id,
      has_message: !!payload.message,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[Telegram Webhook] Error:', error);
    // No filtrar detalles del error al cliente
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Comparación de strings timing-safe
 * Previene timing attacks comparando longitudes primero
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