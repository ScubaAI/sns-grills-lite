export type PaymentMethod = 'lightning' | 'onchain' | 'mercadopago' | 'stripe';

export interface PaymentOrder {
  id: string;
  invoiceId?: string;
  preferenceId?: string;
  orderId: string;
  amount: number;
  currency: string;
  status: string;
  method: PaymentMethod;
  productSlug?: string;
  customerEmail?: string;
  customerName?: string;
  createdAt: Date;
  updatedAt: Date;
  paidAt?: Date;
  paymentMethod?: string;
  txId?: string;
  events: unknown[];
}
