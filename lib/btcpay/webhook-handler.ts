// lib/btcpay/webhook-handler.ts
import type { BTCPayWebhookPayload, WebhookEventType } from './types';
import { updateOrderStatus, getOrder } from './invoice';
import { sendTelegramNotification } from '@/lib/utils/telegram';

// ═══════════════════════════════════════════
// 🎯 HANDLER PRINCIPAL
// ═══════════════════════════════════════════

export async function handleWebhookEvent(
  payload: BTCPayWebhookPayload
): Promise<void> {
  console.log(`[Webhook] 📡 Received event: ${payload.type}`, {
    invoiceId: payload.invoiceId,
    deliveryId: payload.deliveryId,
    isRedelivery: payload.isRedelivery,
  });

  const order = getOrder(payload.invoiceId);
  if (!order) {
    console.warn(
      `[Webhook] ⚠️  Order not found for invoice ${payload.invoiceId}. Skipping.`
    );
    return;
  }

  // Registrar evento en el historial de la orden
  order.events.push({
    deliveryId: payload.deliveryId,
    type: payload.type,
    timestamp: payload.timestamp,
    data: payload,
  });

  // Dispatch por tipo de evento
  switch (payload.type) {
    case 'InvoiceCreated':
      await onInvoiceCreated(payload, order);
      break;
    case 'InvoiceReceivedPayment':
      await onPaymentReceived(payload, order);
      break;
    case 'InvoiceProcessing':
      await onInvoiceProcessing(payload, order);
      break;
    case 'InvoicePaymentSettled':
    case 'InvoiceSettled':
      await onInvoiceSettled(payload, order);
      break;
    case 'InvoiceExpired':
      await onInvoiceExpired(payload, order);
      break;
    case 'InvoiceInvalid':
      await onInvoiceInvalid(payload, order);
      break;
    default:
      console.log(`[Webhook] ℹ️  Unhandled event type: ${payload.type}`);
  }
}

// ═══════════════════════════════════════════
// 🎬 EVENT HANDLERS
// ═══════════════════════════════════════════

async function onInvoiceCreated(
  _payload: BTCPayWebhookPayload,
  order: { orderId: string; amount: number; currency: string }
) {
  console.log(`[Invoice] 📝 Created: ${order.orderId}`);
}

async function onPaymentReceived(
  payload: BTCPayWebhookPayload,
  order: { invoiceId: string; orderId: string }
) {
  updateOrderStatus(payload.invoiceId, 'Processing');
  console.log(`[Invoice] 💸 Payment received for ${order.orderId}`);
}

async function onInvoiceProcessing(
  payload: BTCPayWebhookPayload,
  order: { orderId: string }
) {
  updateOrderStatus(payload.invoiceId, 'Processing');
  console.log(`[Invoice] ⏳ Processing: ${order.orderId}`);
}

async function onInvoiceSettled(
  payload: BTCPayWebhookPayload,
  order: {
    invoiceId: string;
    orderId: string;
    amount: number;
    currency: string;
    customerEmail?: string;
    productSlug?: string;
  }
) {
  const updated = updateOrderStatus(payload.invoiceId, 'Settled', {
    paidAt: new Date(payload.timestamp * 1000),
    paidAmount: payload.payment?.value,
    paymentMethod: payload.payment?.paymentMethod,
    txId: payload.payment?.transactionId,
  });

  // 🔔 Notificaciones
  await notifyOrderPaid(updated!);

  console.log(`[Invoice] ✅ SETTLED: ${order.orderId}`, {
    amount: order.amount,
    currency: order.currency,
    txId: payload.payment?.transactionId,
  });
}

async function onInvoiceExpired(
  payload: BTCPayWebhookPayload,
  order: { orderId: string }
) {
  updateOrderStatus(payload.invoiceId, 'Expired');
  console.log(`[Invoice] ⏰ Expired: ${order.orderId}`);
}

async function onInvoiceInvalid(
  payload: BTCPayWebhookPayload,
  order: { orderId: string }
) {
  updateOrderStatus(payload.invoiceId, 'Invalid');
  await notifyOrderFailed(order.orderId, 'Pago marcado como inválido');
  console.log(`[Invoice] ❌ Invalid: ${order.orderId}`);
}

// ═══════════════════════════════════════════
// 📢 NOTIFICACIONES
// ═══════════════════════════════════════════

async function notifyOrderPaid(order: {
  orderId: string;
  amount: number;
  currency: string;
  customerEmail?: string;
  productSlug?: string;
}) {
  const message =
    `🔥 *¡PAGO CONFIRMADO!*\n\n` +
    `📦 Orden: \`${order.orderId}\`\n` +
    `💰 Monto: ${order.amount} ${order.currency}\n` +
    `🎯 Producto: ${order.productSlug ?? 'N/A'}\n` +
    `👤 Email: ${order.customerEmail ?? 'N/A'}`;

  try {
    await sendTelegramNotification(message);
  } catch (err) {
    console.error('[Webhook] Telegram notification failed:', err);
  }

  // TODO Fase 4: Enviar email de confirmación al cliente
  // TODO Fase 4: Actualizar estado en base de datos (Prisma/Neon)
}

async function notifyOrderFailed(orderId: string, reason: string) {
  const message =
    `⚠️ *PAGO FALLIDO*\n\n` +
    `📦 Orden: \`${orderId}\`\n` +
    `❌ Razón: ${reason}`;

  try {
    await sendTelegramNotification(message);
  } catch (err) {
    console.error('[Webhook] Telegram notification failed:', err);
  }
}