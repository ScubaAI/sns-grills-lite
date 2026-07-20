// app/api/checkout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createInvoice } from '@/lib/btcpay/invoice';
import { BTCPayError } from '@/lib/btcpay/client';
import type { CartItem } from '@/lib/types/cart';

const CheckoutSchema = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      slug: z.string(),
      price: z.number(),
      currency: z.string(),
      image: z.string(),
      category: z.string(),
      quantity: z.number().positive(),
    })
  ).min(1, 'El carrito debe tener al menos un producto'),
  total: z.number().positive(),
  currency: z.string().min(2).max(5).default('MXN'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = CheckoutSchema.safeParse(body);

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

    const { items, total, currency } = parsed.data;
    const productNames = items.map((i) => `${i.quantity}x ${i.name}`).join(', ');
    const productSlugs = items.map((i) => i.slug).join(',');

    const { invoice } = await createInvoice({
      amount: total,
      currency,
      productName: productNames,
      productSlug: productSlugs,
      source: 'pos',
      paymentMethods: ['BTC-LightningNetwork', 'BTC'],
    });

    return NextResponse.json({
      ok: true,
      data: {
        invoiceId: invoice.id,
        checkoutUrl: invoice.checkoutLink,
        expiresAt: invoice.expirationTime * 1000,
        total,
        currency,
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          quantity: i.quantity,
          price: i.price,
        })),
      },
    });
  } catch (error) {
    console.error('[API] /api/checkout error:', error);

    if (error instanceof BTCPayError) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Error al crear el pago',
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
    message: 'Checkout endpoint. Use POST with cart items to create a BTCPay invoice.',
  });
}
