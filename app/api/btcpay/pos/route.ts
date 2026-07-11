// app/api/btcpay/pos/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createInvoice } from '@/lib/btcpay/invoice';
import { BTCPayError } from '@/lib/btcpay/client';

const POSSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().min(2).max(5).default('MXN'),
  tip: z.number().min(0).optional(),
  description: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = POSSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Datos inválidos', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const total = parsed.data.amount + (parsed.data.tip ?? 0);

    const { invoice } = await createInvoice({
      amount: total,
      currency: parsed.data.currency,
      productName: parsed.data.description ?? 'Venta POS',
      source: 'pos',
      // POS = HighSpeed para pagos rápidos en mostrador
      paymentMethods: ['BTC-LightningNetwork', 'BTC'],
    });

    return NextResponse.json({
      ok: true,
      data: {
        invoiceId: invoice.id,
        checkoutUrl: invoice.checkoutLink,
        expiresAt: invoice.expirationTime * 1000,
        total,
        currency: parsed.data.currency,
      },
    });
  } catch (error) {
    console.error('[API] /api/btcpay/pos error:', error);

    if (error instanceof BTCPayError) {
      return NextResponse.json(
        { ok: false, error: 'Error al crear pago POS' },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: false, error: 'Error interno' },
      { status: 500 }
    );
  }
}