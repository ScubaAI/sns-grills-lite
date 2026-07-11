// lib/btcpay/invoice.ts
import { btcpayClient } from './client';
import { generateOrderId, formatAmount } from './utils';
import type { CreateInvoiceRequest, BTCPayInvoice, Order } from './types';

// ═══════════════════════════════════════════
// 📦 ORDER STORAGE (Fase 4: migrar a Prisma/Neon)
// Por ahora usamos Map in-memory + console logs
// ═══════════════════════════════════════════

const orderStore = new Map<string, Order>();

// ═══════════════════════════════════════════
// 💰 CREAR INVOICE
// ═══════════════════════════════════════════

export interface CreateInvoiceParams {
  amount: number;
  currency: string;
  productSlug?: string;
  productName?: string;
  customerEmail?: string;
  customerName?: string;
  source?: 'quote' | 'pos' | 'demo';
  paymentMethods?: string[];
}

export async function createInvoice(
  params: CreateInvoiceParams
): Promise<{ invoice: BTCPayInvoice; order: Order }> {
  const orderId = generateOrderId();

  const request: CreateInvoiceRequest = {
    amount: params.amount,
    currency: params.currency,
    metadata: {
      orderId,
      productSlug: params.productSlug,
      productName: params.productName,
      customerEmail: params.customerEmail,
      customerName: params.customerName,
      source: params.source ?? 'quote',
    },
    checkout: {
      speedPolicy: 'MediumSpeed',
      paymentMethods: params.paymentMethods ?? [
        'BTC',
        'BTC-LightningNetwork',
      ],
      expirationMinutes: 30,
      monitoringMinutes: 60,
    },
  };

  console.log(`[Invoice] 📝 Creating invoice for order ${orderId}`, {
    amount: formatAmount(params.amount, params.currency),
    currency: params.currency,
  });

  const invoice = await btcpayClient.createInvoice(request);

  // Crear orden en memoria (Fase 4: persistir en DB)
  const order: Order = {
    id: orderId,
    invoiceId: invoice.id,
    orderId,
    amount: params.amount,
    currency: params.currency,
    status: invoice.status,
    productSlug: params.productSlug,
    customerEmail: params.customerEmail,
    createdAt: new Date(invoice.createdTime * 1000),
    updatedAt: new Date(),
    events: [],
  };

  orderStore.set(invoice.id, order);

  console.log(`[Invoice] ✅ Created successfully`, {
    invoiceId: invoice.id,
    orderId,
    checkoutLink: invoice.checkoutLink,
  });

  return { invoice, order };
}

// ═══════════════════════════════════════════
// 🔍 CONSULTAR
// ═══════════════════════════════════════════

export function getOrder(invoiceId: string): Order | undefined {
  return orderStore.get(invoiceId);
}

export function getAllOrders(): Order[] {
  return Array.from(orderStore.values());
}

// ═══════════════════════════════════════════
// 🔄 ACTUALIZAR (llamado por webhook handler)
// ═══════════════════════════════════════════

export function updateOrderStatus(
  invoiceId: string,
  status: string,
  extra: Partial<Order> = {}
): Order | null {
  const order = orderStore.get(invoiceId);
  if (!order) return null;

  const updated: Order = {
    ...order,
    status: status as Order['status'],
    updatedAt: new Date(),
    ...extra,
  };

  orderStore.set(invoiceId, updated);

  console.log(`[Order] 🔄 Status updated`, {
    invoiceId,
    orderId: order.orderId,
    status,
  });

  return updated;
}