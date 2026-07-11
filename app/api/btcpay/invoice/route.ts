// app/api/btcpay/invoice/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createInvoice } from '@/lib/btcpay/invoice';
import { BTCPayError } from '@/lib/btcpay/client';

const InvoiceSchema = z.object({
  amount: z.number().positive('El monto debe ser positivo'),
  currency: z.string().min(2).max(5).default('MXN'),
  productSlug: z.string().optional(),
  productName: z.string().optional(),
  customerEmail: z.string().email().optional(),
  customerName: z.string().optional(),
  source: z.enum(['quote', 'pos', 'demo']).default('quote'),
  paymentMethods: z.array(z.string()).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = InvoiceSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Datos inválidos',
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { invoice, order } = await createInvoice(parsed.data);

    return NextResponse.json({
      ok: true,
      data: {
        invoiceId: invoice.id,
        orderId: order.orderId,
        checkoutUrl: invoice.checkoutLink,
        expiresAt: invoice.expirationTime * 1000,
        amount: invoice.amount,
        currency: invoice.currency,
      },
    });
  } catch (error) {
    console.error('[API] /api/btcpay/invoice error:', error);

    if (error instanceof BTCPayError) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Error al crear la factura',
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