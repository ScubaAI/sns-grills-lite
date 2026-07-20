export const PAYMENT = {
  btcpayUrl: process.env.NEXT_PUBLIC_BTCPAY_URL || '',
  lightningAddress: process.env.NEXT_PUBLIC_LIGHTNING_ADDRESS || '',
  onChainAddress: process.env.NEXT_PUBLIC_BTC_ONCHAIN_ADDRESS || '',
  mercadoPagoPublicKey: process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY || '',
  mercadoPagoPosLink: process.env.NEXT_PUBLIC_MERCADOPAGO_POS_URL || '',
  stripePaymentLink: process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || '',
  preferredFiatMethod: 'mercadopago' as 'mercadopago' | 'stripe',
};
