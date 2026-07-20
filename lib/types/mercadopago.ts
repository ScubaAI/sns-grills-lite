export interface MercadoPagoPreferenceItem {
  title: string;
  description?: string;
  quantity: number;
  unit_price: number;
  currency_id?: string;
}

export interface MercadoPagoPreferencePayer {
  name?: string;
  surname?: string;
  email?: string;
  phone?: {
    area_code?: string;
    number?: string;
  };
}

export interface MercadoPagoPreference {
  items: MercadoPagoPreferenceItem[];
  payer?: MercadoPagoPreferencePayer;
  back_urls?: {
    success?: string;
    failure?: string;
    pending?: string;
  };
  auto_return?: string;
  external_reference?: string;
  notification_url?: string;
  expires?: boolean;
  expiration_date_from?: string;
  expiration_date_to?: string;
}

export interface MercadoPagoPreferenceResponse {
  id: string;
  init_point: string;
  sandbox_init_point?: string;
  collector_id: number;
  date_created: string;
  items: MercadoPagoPreferenceItem[];
  payer?: MercadoPagoPreferencePayer;
  back_urls?: {
    success: string;
    failure: string;
    pending: string;
  };
  auto_return: string;
  external_reference?: string;
  expires: boolean;
  expiration_date_from?: string;
  expiration_date_to?: string;
}

export interface MercadoPagoWebhookPayload {
  action: 'payment.created' | 'payment.updated' | 'payment.captured';
  api_version: string;
  data: {
    id: string;
  };
  date_created: string;
  id: number;
  live_mode: boolean;
  type: 'payment';
  user_id: string;
}

export interface MercadoPagoPayment {
  id: number;
  status: 'pending' | 'approved' | 'authorized' | 'in_process' | 'in_mediation' | 'rejected' | 'cancelled' | 'refunded' | 'charged_back';
  status_detail: string;
  external_reference?: string;
  transaction_amount: number;
  currency_id: string;
  payment_method_id: string;
  payment_type_id: string;
  date_created: string;
  date_approved?: string;
  payer?: {
    email: string;
    identification?: {
      type: string;
      number: string;
    };
  };
}

export class MercadoPagoError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public body: string
  ) {
    super(message);
    this.name = 'MercadoPagoError';
  }
}
