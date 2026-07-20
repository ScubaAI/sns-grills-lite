// app/api/mercadopago/webhook/route.ts
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { handleMercadoPagoWebhook } from '@/lib/mercadopago/webhook-handler';
import type { MercadoPagoWebhookPayload } from '@/lib/types/mercadopago';

export async function POST(request: NextRequest) {
  try {
    const webhookSecret = process.env.MERCADOPAGO_WEBHOOK_SECRET;

    if (webhookSecret) {
      const signature = request.headers.get('x-signature');
      const dataId = request.headers.get('x-data-id');

      if (!signature || !dataId) {
        console.error('[MercadoPago Webhook] Missing signature headers');
        return NextResponse.json(
          { ok: false, error: 'Missing signature headers' },
          { status: 401 }
        );
      }

      const expectedSignature = crypto
        .createHmac('sha256', webhookSecret)
        .update(`${dataId}&${request.headers.get('x-request-id') || ''}`, 'utf8')
        .digest('hex');

      if (signature !== expectedSignature) {
        console.error('[MercadoPago Webhook] Invalid signature');
        return NextResponse.json(
          { ok: false, error: 'Invalid signature' },
          { status: 401 }
        );
      }
    }

    const payload: MercadoPagoWebhookPayload = await request.json();

    await handleMercadoPagoWebhook(payload);

    return NextResponse.json({ ok: true, received: payload.type });
  } catch (error) {
    console.error('[MercadoPago Webhook] ❌ Processing error:', error);

    return NextResponse.json(
      { ok: false, error: 'Processing error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    configured: {
      accessToken: !!process.env.MERCADOPAGO_ACCESS_TOKEN,
      publicKey: !!process.env.MERCADOPAGO_PUBLIC_KEY,
      webhookSecret: !!process.env.MERCADOPAGO_WEBHOOK_SECRET,
    },
    webhookUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/mercadopago/webhook`,
  });
}
