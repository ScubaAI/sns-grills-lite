// lib/btcpay/client.ts
import type { BTCPayInvoice, CreateInvoiceRequest } from './types';

// ═══════════════════════════════════════════
// ⚙️ CONFIG
// ═══════════════════════════════════════════

const BTCPAY_URL = process.env.BTCPAY_URL!;
const BTCPAY_STORE_ID = process.env.BTCPAY_STORE_ID!;
const BTCPAY_API_KEY = process.env.BTCPAY_API_KEY!;

if (!BTCPAY_URL || !BTCPAY_STORE_ID || !BTCPAY_API_KEY) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('[BTCPay] Missing required environment variables');
  }
  console.warn('[BTCPay] ⚠️  Environment variables not configured');
}

const BASE_URL = `${BTCPAY_URL}/api/v1/stores/${BTCPAY_STORE_ID}`;

// ═══════════════════════════════════════════
// 🧠 HTTP CLIENT
// ═══════════════════════════════════════════

class BTCPayClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${BASE_URL}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `token ${BTCPAY_API_KEY}`,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(
        `[BTCPay] Request failed: ${response.status} ${response.statusText}`,
        errorBody
      );
      throw new BTCPayError(
        `BTCPay API error: ${response.status}`,
        response.status,
        errorBody
      );
    }

    // 204 No Content
    if (response.status === 204) {
      return {} as T;
    }

    return response.json() as Promise<T>;
  }

  // ═══════════════════════════════════════════
  // 💰 INVOICES
  // ═══════════════════════════════════════════

  async createInvoice(params: CreateInvoiceRequest): Promise<BTCPayInvoice> {
    const payload = {
      amount: params.amount.toString(),
      currency: params.currency,
      metadata: params.metadata,
      checkout: {
        speedPolicy: params.checkout?.speedPolicy ?? 'MediumSpeed',
        paymentMethods: params.checkout?.paymentMethods,
        redirectURL:
          params.checkout?.redirectURL ??
          `${process.env.NEXT_PUBLIC_APP_URL}/confirmacion?orderId=${params.metadata.orderId}`,
        redirectAutomatically: params.checkout?.redirectAutomatically ?? true,
        defaultPaymentMethod: params.checkout?.defaultPaymentMethod,
        expirationMinutes: params.checkout?.expirationMinutes ?? 30,
        monitoringMinutes: params.checkout?.monitoringMinutes ?? 60,
      },
    };

    return this.request<BTCPayInvoice>('/invoices', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async getInvoice(invoiceId: string): Promise<BTCPayInvoice> {
    return this.request<BTCPayInvoice>(`/invoices/${invoiceId}`);
  }

  async cancelInvoice(invoiceId: string): Promise<void> {
    await this.request<void>(`/invoices/${invoiceId}`, {
      method: 'DELETE',
    });
  }

  // ═══════════════════════════════════════════
  // 🎯 PAYMENT METHODS
  // ═══════════════════════════════════════════

  async getPaymentMethods(invoiceId: string) {
    return this.request<unknown[]>(`/invoices/${invoiceId}/payment-methods`);
  }

  // ═══════════════════════════════════════════
  // 🏪 STORE INFO
  // ═══════════════════════════════════════════

  async getStoreInfo() {
    return this.request<unknown>('');
  }
}

// ═══════════════════════════════════════════
// ⚠️ CUSTOM ERROR
// ═══════════════════════════════════════════

export class BTCPayError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public body: string
  ) {
    super(message);
    this.name = 'BTCPayError';
  }
}

// ═══════════════════════════════════════════
// 📤 SINGLETON EXPORT
// ═══════════════════════════════════════════

export const btcpayClient = new BTCPayClient();