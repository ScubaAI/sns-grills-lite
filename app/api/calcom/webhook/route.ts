// app/api/calcom/webhook/route.ts
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { handleCalComWebhook } from '@/lib/calcom/webhook-handler';
import type { CalComWebhookPayload } from '@/lib/types/calcom';

export async function POST(request: NextRequest) {
  try {
    const webhookSecret = process.env.CALCOM_WEBHOOK_SECRET;
    
    if (webhookSecret) {
      const signature = request.headers.get('calcom-signature') || request.headers.get('x-calcom-signature');
      
      if (!signature) {
        console.error('[Cal.com Webhook] Missing signature');
        return NextResponse.json(
          { ok: false, error: 'Missing signature' },
          { status: 401 }
        );
      }

      const body = await request.text();
      const expectedSignature = crypto
        .createHmac('sha256', webhookSecret)
        .update(body, 'utf8')
        .digest('hex');

      if (signature !== expectedSignature) {
        console.error('[Cal.com Webhook] Invalid signature');
        return NextResponse.json(
          { ok: false, error: 'Invalid signature' },
          { status: 401 }
        );
      }

      const payload = JSON.parse(body) as CalComWebhookPayload;
      await handleCalComWebhook(payload);
    } else {
      const payload = (await request.json()) as CalComWebhookPayload;
      await handleCalComWebhook(payload);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[Cal.com Webhook] ❌ Processing error:', error);
    return NextResponse.json(
      { ok: false, error: 'Processing error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    configured: {
      apiKey: !!process.env.CALCOM_API_KEY,
      org: !!process.env.NEXT_PUBLIC_CAL_COM_ORG,
      eventType: !!process.env.NEXT_PUBLIC_CAL_COM_EVENT_TYPE,
      webhookSecret: !!process.env.CALCOM_WEBHOOK_SECRET,
    },
    webhookUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/calcom/webhook`,
  });
}
