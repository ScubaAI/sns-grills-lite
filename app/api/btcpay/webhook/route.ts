// app/api/btcpay/webhook/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { verifyWebhookSignature } from '@/lib/btcpay/utils';
import { handleWebhookEvent } from '@/lib/btcpay/webhook-handler';
import type { BTCPayWebhookPayload } from '@/lib/btcpay/types';

export async function POST(request: NextRequest) {
  try {
    // 1. Leer raw body (importante: NO parsear con request.json())
    const rawBody = await request.text();

    // 2. Obtener firma del header
    const signature = request.headers.get('BTCPAY-SIG');

    // 3. Verificar firma HMAC
    const webhookSecret = process.env.BTCPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error('[Webhook] ❌ BTCPAY_WEBHOOK_SECRET not configured');
      return NextResponse.json(
        { ok: false, error: 'Webhook not configured' },
        { status: 500 }
      );
    }

    const isValid = verifyWebhookSignature(rawBody, signature, webhookSecret);
    if (!isValid) {
      console.error('[Webhook] ❌ Invalid signature');
      return NextResponse.json(
        { ok: false, error: 'Invalid signature' },
        { status: 401 }
      );
    }

    // 4. Parsear payload
    const payload: BTCPayWebhookPayload = JSON.parse(rawBody);

    // 5. Procesar evento (manejamos redelivery correctamente)
    await handleWebhookEvent(payload);

    // 6. BTCPay espera 200 para considerar el webhook "entregado"
    return NextResponse.json({ ok: true, received: payload.type });
  } catch (error) {
    console.error('[Webhook] ❌ Processing error:', error);

    // Retornar 500 para que BTCPay reintente
    return NextResponse.json(
      { ok: false, error: 'Processing error' },
      { status: 500 }
    );
  }
}

// GET endpoint para health check / debug (solo dev)
export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    configured: {
      url: !!process.env.BTCPAY_URL,
      storeId: !!process.env.BTCPAY_STORE_ID,
      apiKey: !!process.env.BTCPAY_API_KEY,
      webhookSecret: !!process.env.BTCPAY_WEBHOOK_SECRET,
    },
    webhookUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/btcpay/webhook`,
  });
}