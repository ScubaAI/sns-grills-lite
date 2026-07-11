// lib/btcpay/utils.ts
import crypto from 'crypto';

/**
 * Verifica la firma HMAC-SHA256 del webhook de BTCPay
 * BTCPay firma el raw body con el webhook secret usando SHA256
 */
export function verifyWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string
): boolean {
  if (!signatureHeader || !secret) return false;

  try {
    // BTCPay usa el formato: "sha256=<hex>"
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(rawBody, 'utf8')
      .digest('hex');

    const receivedSignature = signatureHeader.replace(/^sha256=/, '');

    // Comparación constant-time para evitar timing attacks
    return crypto.timingSafeEqual(
      Buffer.from(expectedSignature, 'hex'),
      Buffer.from(receivedSignature, 'hex')
    );
  } catch (error) {
    console.error('[BTCPay] Signature verification error:', error);
    return false;
  }
}

/**
 * Genera un orderId único para tracking interno
 */
export function generateOrderId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `SNS-${timestamp}-${random}`;
}

/**
 * Formatea moneda para BTCPay
 * BTC usa 8 decimales, fiat usa 2
 */
export function formatAmount(amount: number, currency: string): string {
  const decimals = ['BTC', 'LTC', 'ETH'].includes(currency.toUpperCase()) ? 8 : 2;
  return amount.toFixed(decimals);
}

/**
 * Mapea estados de BTCPay a estados de UI
 */
export function mapStatusToUI(status: string): 'pending' | 'paid' | 'failed' | 'expired' {
  switch (status) {
    case 'New':
    case 'Processing':
      return 'pending';
    case 'Settled':
      return 'paid';
    case 'Invalid':
      return 'failed';
    case 'Expired':
      return 'expired';
    default:
      return 'pending';
  }
}