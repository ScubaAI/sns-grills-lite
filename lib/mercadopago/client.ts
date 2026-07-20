import { MercadoPagoError } from '@/lib/types/mercadopago';
import type {
  MercadoPagoPreference,
  MercadoPagoPreferenceResponse,
  MercadoPagoPayment,
} from '@/lib/types/mercadopago';

const ACCESS_TOKEN = process.env.MERCADOPAGO_ACCESS_TOKEN!;
const PUBLIC_KEY = process.env.MERCADOPAGO_PUBLIC_KEY!;

if (!ACCESS_TOKEN || !PUBLIC_KEY) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('[MercadoPago] Missing required environment variables');
  }
  console.warn('[MercadoPago] ⚠️  Environment variables not configured');
}

const BASE_URL = 'https://api.mercadopago.com';

class MercadoPagoClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${BASE_URL}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(
        `[MercadoPago] Request failed: ${response.status} ${response.statusText}`,
        errorBody
      );
      throw new MercadoPagoError(
        `MercadoPago API error: ${response.status}`,
        response.status,
        errorBody
      );
    }

    if (response.status === 204) {
      return {} as T;
    }

    return response.json() as Promise<T>;
  }

  async createPreference(
    preference: MercadoPagoPreference
  ): Promise<MercadoPagoPreferenceResponse> {
    return this.request<MercadoPagoPreferenceResponse>('/checkout/preferences', {
      method: 'POST',
      body: JSON.stringify(preference),
    });
  }

  async getPreference(preferenceId: string): Promise<MercadoPagoPreferenceResponse> {
    return this.request<MercadoPagoPreferenceResponse>(`/checkout/preferences/${preferenceId}`);
  }

  async getPayment(paymentId: string | number): Promise<MercadoPagoPayment> {
    return this.request<MercadoPagoPayment>(`/v1/payments/${paymentId}`);
  }
}

export const mercadopagoClient = new MercadoPagoClient();
