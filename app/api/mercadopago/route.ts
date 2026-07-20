// app/api/mercadopago/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createPreference } from '@/lib/mercadopago/preference';
import { MercadoPagoError } from '@/lib/types/mercadopago';

const PreferenceSchema = {
  productName: (v: unknown) => typeof v === 'string' && v.length > 0,
  amount: (v: unknown) => typeof v === 'number' && v > 0,
  productSlug: (v: unknown) => typeof v === 'string' || v === undefined || v === null,
  customerEmail: (v: unknown) => typeof v === 'string' && v.includes('@') || v === undefined || v === null,
  customerName: (v: unknown) => typeof v === 'string' || v === undefined || v === null,
  quantity: (v: unknown) => typeof v === 'number' && v > 0 || v === undefined || v === null,
  description: (v: unknown) => typeof v === 'string' || v === undefined || v === null,
  currency: (v: unknown) => typeof v === 'string' || v === undefined || v === null,
  source: (v: unknown) => ['quote', 'pos', 'demo'].includes(v as string) || v === undefined || v === null,
};

function validateBody(body: Record<string, unknown>) {
  const errors: string[] = [];
  for (const [key, validator] of Object.entries(PreferenceSchema)) {
    if (!validator(body[key])) {
      errors.push(key);
    }
  }
  return errors;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const errors = validateBody(body);

    if (errors.length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Datos inválidos',
          details: errors,
        },
        { status: 400 }
      );
    }

    const preference = await createPreference({
      productName: body.productName as string,
      productSlug: body.productSlug as string | undefined,
      amount: body.amount as number,
      currency: (body.currency as string | undefined) || 'MXN',
      customerEmail: body.customerEmail as string | undefined,
      customerName: body.customerName as string | undefined,
      quantity: (body.quantity as number | undefined) || 1,
      description: body.description as string | undefined,
      source: (body.source as 'quote' | 'pos' | 'demo' | undefined) || 'quote',
    });

    return NextResponse.json({
      ok: true,
      data: {
        preferenceId: preference.id,
        initPoint: preference.init_point,
        sandboxInitPoint: preference.sandbox_init_point,
        externalReference: preference.external_reference,
      },
    });
  } catch (error) {
    console.error('[API] /api/mercadopago error:', error);

    if (error instanceof MercadoPagoError) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Error al crear la preferencia de pago',
          message: error.message,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: false, error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

export async function GET() {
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
