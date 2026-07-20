import { describe, it, expect } from '@jest/globals';
import crypto from 'crypto';
import {
  verifyWebhookSignature,
  generateOrderId,
  formatAmount,
  mapStatusToUI,
} from '@/lib/btcpay/utils';

describe('verifyWebhookSignature', () => {
  const secret = 'test-webhook-secret';
  const payload = '{"event":"InvoiceCreated"}';
  const errorSpy = jest.spyOn(console, 'error').mockImplementation();

  afterAll(() => {
    errorSpy.mockRestore();
  });

  it('returns true for a valid signature', () => {
    const signature = crypto
      .createHmac('sha256', secret)
      .update(payload, 'utf8')
      .digest('hex');
    const header = `sha256=${signature}`;
    expect(verifyWebhookSignature(payload, header, secret)).toBe(true);
  });

  it('returns false for an invalid signature', () => {
    const header = 'sha256=invalid';
    expect(verifyWebhookSignature(payload, header, secret)).toBe(false);
  });

  it('returns false when signature header is null', () => {
    expect(verifyWebhookSignature(payload, null, secret)).toBe(false);
  });

  it('returns false when secret is empty', () => {
    const signature = crypto
      .createHmac('sha256', '')
      .update(payload, 'utf8')
      .digest('hex');
    const header = `sha256=${signature}`;
    expect(verifyWebhookSignature(payload, header, '')).toBe(false);
  });

  it('returns false when signature header is missing sha256 prefix', () => {
    expect(verifyWebhookSignature(payload, 'totally-invalid-signature', secret)).toBe(false);
  });
});

describe('generateOrderId', () => {
  it('returns string with SNS- prefix', () => {
    const id = generateOrderId();
    expect(id.startsWith('SNS-')).toBe(true);
  });

  it('returns uppercase alphanumeric string', () => {
    const id = generateOrderId();
    expect(id).toMatch(/^SNS-[A-Z0-9]+-[A-Z0-9]+$/);
  });

  it('generates unique ids on successive calls', () => {
    const ids = new Set(Array.from({ length: 100 }, () => generateOrderId()));
    expect(ids.size).toBe(100);
  });
});

describe('formatAmount', () => {
  it('formats crypto with 8 decimals', () => {
    expect(formatAmount(0.00000001, 'BTC')).toBe('0.00000001');
    expect(formatAmount(1.5, 'LTC')).toBe('1.50000000');
    expect(formatAmount(2, 'ETH')).toBe('2.00000000');
  });

  it('formats crypto case-insensitively', () => {
    expect(formatAmount(1.5, 'btc')).toBe('1.50000000');
  });

  it('formats fiat with 2 decimals', () => {
    expect(formatAmount(1500.5, 'USD')).toBe('1500.50');
    expect(formatAmount(100, 'MXN')).toBe('100.00');
  });

  it('handles zero', () => {
    expect(formatAmount(0, 'BTC')).toBe('0.00000000');
    expect(formatAmount(0, 'USD')).toBe('0.00');
  });
});

describe('mapStatusToUI', () => {
  it('maps New and Processing to pending', () => {
    expect(mapStatusToUI('New')).toBe('pending');
    expect(mapStatusToUI('Processing')).toBe('pending');
  });

  it('maps Settled to paid', () => {
    expect(mapStatusToUI('Settled')).toBe('paid');
  });

  it('maps Invalid to failed', () => {
    expect(mapStatusToUI('Invalid')).toBe('failed');
  });

  it('maps Expired to expired', () => {
    expect(mapStatusToUI('Expired')).toBe('expired');
  });

  it('defaults unknown status to pending', () => {
    expect(mapStatusToUI('Unknown')).toBe('pending');
  });
});
