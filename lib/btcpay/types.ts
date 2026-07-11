// lib/btcpay/types.ts

// ═══════════════════════════════════════════
// 📋 REQUEST TYPES
// ═══════════════════════════════════════════

export interface CreateInvoiceRequest {
  amount: number;
  currency: string; // MXN, USD, BTC, SATS
  metadata: {
    orderId: string;
    productSlug?: string;
    productName?: string;
    customerEmail?: string;
    customerName?: string;
    source: 'quote' | 'pos' | 'demo';
  };
  checkout?: {
    speedPolicy?: 'HighSpeed' | 'MediumSpeed' | 'LowSpeed' | 'LowMediumSpeed';
    paymentMethods?: string[]; // ['BTC', 'BTC-LightningNetwork', 'MXN']
    redirectURL?: string;
    redirectAutomatically?: boolean;
    defaultPaymentMethod?: string;
    expirationMinutes?: number;
    monitoringMinutes?: number;
  };
}

export interface CreatePOSRequest {
  amount: number;
  currency: string;
  tip?: number;
  description?: string;
}

// ═══════════════════════════════════════════
// 📋 BTCPAY RESPONSE TYPES
// ═══════════════════════════════════════════

export interface BTCPayInvoice {
  id: string;
  storeId: string;
  amount: string;
  currency: string;
  type: 'Standard' | 'TopUp';
  checkout: {
    speedPolicy: string;
    paymentMethods: string[];
    expirationMinutes: number;
    monitoringMinutes: number;
    paymentTolerance: number;
    redirectURL: string | null;
    redirectAutomatically: boolean;
    defaultPaymentMethod: string | null;
  };
  createdTime: number;
  expirationTime: number;
  monitoringTime: number;
  status: InvoiceStatus;
  additionalStatus: string;
  metadata: Record<string, unknown>;
  checkoutLink: string;
}

export type InvoiceStatus =
  | 'New'
  | 'Processing'
  | 'Expired'
  | 'Invalid'
  | 'Settled';

// ═══════════════════════════════════════════
// 📡 WEBHOOK EVENT TYPES
// ═══════════════════════════════════════════

export type WebhookEventType =
  | 'InvoiceCreated'
  | 'InvoiceReceivedPayment'
  | 'InvoicePaymentSettled'
  | 'InvoiceProcessing'
  | 'InvoiceExpired'
  | 'InvoiceInvalid'
  | 'InvoiceSettled';

export interface BTCPayWebhookPayload {
  deliveryId: string;
  webhookId: string;
  originalDeliveryId: string;
  isRedelivery: boolean;
  type: WebhookEventType;
  timestamp: number;
  storeId: string;
  invoiceId: string;
  metadata?: {
    orderId?: string;
  };
  payment?: {
    id: string;
    value: string;
    fee: string;
    rate: string;
    paymentMethod: string;
    status: string;
    transactionId?: string;
    receivedDate: number;
  };
  expirationTime?: number;
  manuallyMarked?: boolean;
}

// ═══════════════════════════════════════════
// 📋 INTERNAL ORDER TYPE
// ═══════════════════════════════════════════

export interface Order {
  id: string;
  invoiceId: string;
  orderId: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  productSlug?: string;
  customerEmail?: string;
  createdAt: Date;
  updatedAt: Date;
  paidAt?: Date;
  paidAmount?: string;
  paymentMethod?: string;
  txId?: string;
  events: WebhookEvent[];
}

export interface WebhookEvent {
  deliveryId: string;
  type: WebhookEventType;
  timestamp: number;
  data: unknown;
}