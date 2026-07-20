// lib/mercadopago/preference.ts
import { mercadopagoClient } from './client';
import { generateOrderId } from '@/lib/btcpay/utils';
import type { MercadoPagoPreference, MercadoPagoPreferenceResponse } from '@/lib/types/mercadopago';

export interface CreatePreferenceParams {
  productName: string;
  productSlug?: string;
  amount: number;
  currency?: string;
  customerEmail?: string;
  customerName?: string;
  quantity?: number;
  description?: string;
  source?: 'quote' | 'pos' | 'demo';
}

export async function createPreference(
  params: CreatePreferenceParams
): Promise<MercadoPagoPreferenceResponse> {
  const orderId = generateOrderId();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  const preference: MercadoPagoPreference = {
    items: [
      {
        title: params.productName,
        description: params.description || params.productName,
        quantity: params.quantity || 1,
        unit_price: params.amount,
        currency_id: params.currency || 'MXN',
      },
    ],
    payer: params.customerEmail || params.customerName
      ? {
          name: params.customerName?.split(' ')[0],
          surname: params.customerName?.split(' ').slice(1).join(' '),
          email: params.customerEmail,
        }
      : undefined,
    back_urls: {
      success: `${appUrl}/confirmacion?status=success&method=mercadopago&reference=${orderId}&amount=${params.amount}`,
      failure: `${appUrl}/confirmacion?status=error&method=mercadopago&reference=${orderId}`,
      pending: `${appUrl}/confirmacion?status=pending&method=mercadopago&reference=${orderId}&amount=${params.amount}`,
    },
    auto_return: 'approved',
    external_reference: orderId,
    notification_url: `${appUrl}/api/mercadopago/webhook`,
    expires: true,
    expiration_date_from: new Date().toISOString(),
    expiration_date_to: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
  };

  console.log(`[MercadoPago] 📝 Creating preference for order ${orderId}`, {
    amount: params.amount,
    currency: params.currency || 'MXN',
    product: params.productName,
  });

  const result = await mercadopagoClient.createPreference(preference);

  console.log(`[MercadoPago] ✅ Preference created`, {
    preferenceId: result.id,
    initPoint: result.init_point,
    orderId,
  });

  return {
    ...result,
    external_reference: orderId,
  };
}
