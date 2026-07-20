// lib/mercadopago/webhook-handler.ts
import type { MercadoPagoWebhookPayload, MercadoPagoPayment } from '@/lib/types/mercadopago';
import { mercadopagoClient } from './client';

export interface MercadoPagoOrder {
  id: string;
  preferenceId: string;
  paymentId?: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'authorized' | 'in_process' | 'in_mediation' | 'rejected' | 'cancelled' | 'refunded' | 'charged_back';
  productSlug?: string;
  customerEmail?: string;
  createdAt: Date;
  updatedAt: Date;
  paidAt?: Date;
  paymentMethod?: string;
  txId?: string;
}

const orderStore = new Map<string, MercadoPagoOrder>();

export function getMercadoPagoOrder(preferenceId: string): MercadoPagoOrder | undefined {
  return orderStore.get(preferenceId);
}

export function updateMercadoPagoOrder(
  preferenceId: string,
  status: MercadoPagoOrder['status'],
  extra: Partial<MercadoPagoOrder> = {}
): MercadoPagoOrder | null {
  const order = orderStore.get(preferenceId);
  if (!order) return null;

  const updated: MercadoPagoOrder = {
    ...order,
    status,
    updatedAt: new Date(),
    ...extra,
  };

  orderStore.set(preferenceId, updated);

  console.log(`[MercadoPago] 🔄 Order updated`, {
    preferenceId,
    orderId: order.id,
    status,
  });

  return updated;
}

export function saveMercadoPagoOrder(order: MercadoPagoOrder): void {
  orderStore.set(order.preferenceId, order);
}

export async function handleMercadoPagoWebhook(
  payload: MercadoPagoWebhookPayload
): Promise<void> {
  console.log(`[MercadoPago] 📡 Received webhook: ${payload.type}`, {
    action: payload.action,
    dataId: payload.data.id,
    liveMode: payload.live_mode,
  });

  if (payload.type !== 'payment') {
    console.log(`[MercadoPago] ℹ️  Ignoring non-payment webhook: ${payload.type}`);
    return;
  }

  const paymentId = payload.data.id;
  let payment: MercadoPagoPayment;

  try {
    payment = await mercadopagoClient.getPayment(paymentId);
  } catch (error) {
    console.error(`[MercadoPago] ❌ Failed to fetch payment ${paymentId}:`, error);
    return;
  }

  const preferenceId = payment.external_reference;
  if (!preferenceId) {
    console.warn(`[MercadoPago] ⚠️  Payment ${paymentId} has no external_reference. Skipping.`);
    return;
  }

  const order = getMercadoPagoOrder(preferenceId);
  if (!order) {
    console.warn(`[MercadoPago] ⚠️  Order not found for preference ${preferenceId}. Skipping.`);
    return;
  }

  switch (payment.status) {
    case 'pending':
      updateMercadoPagoOrder(preferenceId, 'pending', {
        paymentId: String(payment.id),
        paymentMethod: payment.payment_method_id,
      });
      console.log(`[MercadoPago] ⏳ Payment pending: ${paymentId}`);
      break;

    case 'approved':
    case 'authorized': {
      const updated = updateMercadoPagoOrder(preferenceId, 'approved', {
        paymentId: String(payment.id),
        paidAt: new Date(payment.date_approved || payment.date_created),
        paymentMethod: payment.payment_method_id,
        txId: String(payment.id),
      });

      await notifyPaymentApproved(updated!);
      console.log(`[MercadoPago] ✅ Payment approved: ${paymentId}`, {
        amount: payment.transaction_amount,
        currency: payment.currency_id,
        method: payment.payment_method_id,
      });
      break;
    }

    case 'in_process':
      updateMercadoPagoOrder(preferenceId, 'in_process', {
        paymentId: String(payment.id),
        paymentMethod: payment.payment_method_id,
      });
      console.log(`[MercadoPago] 🔄 Payment in process: ${paymentId}`);
      break;

    case 'rejected':
    case 'cancelled':
    case 'charged_back':
      updateMercadoPagoOrder(preferenceId, 'rejected', {
        paymentId: String(payment.id),
        paymentMethod: payment.payment_method_id,
      });
      console.log(`[MercadoPago] ❌ Payment rejected/cancelled: ${paymentId}`);
      break;

    case 'refunded':
      updateMercadoPagoOrder(preferenceId, 'refunded', {
        paymentId: String(payment.id),
        paymentMethod: payment.payment_method_id,
      });
      console.log(`[MercadoPago] ↩️  Payment refunded: ${paymentId}`);
      break;

    default:
      console.log(`[MercadoPago] ℹ️  Unhandled status: ${payment.status}`);
  }
}

async function notifyPaymentApproved(order: MercadoPagoOrder) {
  const message =
    `🔥 *¡PAGO MERCADOPAGO CONFIRMADO!*\n\n` +
    `📦 Orden: \`${order.id}\`\n` +
    `💰 Monto: ${order.amount} ${order.currency}\n` +
    `🆔 Preferencia: ${order.preferenceId}\n` +
    `🎯 Producto: ${order.productSlug ?? 'N/A'}\n` +
    `👤 Email: ${order.customerEmail ?? 'N/A'}`;

  try {
    const { sendTelegramNotification } = await import('@/lib/utils/telegram');
    await sendTelegramNotification(message);
  } catch (err) {
    console.error('[MercadoPago] Telegram notification failed:', err);
  }

  // TODO Fase 4: Enviar email de confirmación al cliente
  // TODO Fase 4: Actualizar estado en base de datos (Prisma/Neon)
}
