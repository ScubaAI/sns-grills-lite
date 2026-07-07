'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Copy, Check, Coins, CreditCard, ExternalLink, ShieldCheck } from 'lucide-react';
import { EmberQR } from './EmberQR';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

// ============================================
// ️ CONFIGURACIÓN CENTRALIZADA
// ============================================

const CONFIG = {
  // BTCPay Server POS Link
  btcpayPosLink: process.env.NEXT_PUBLIC_BTCPAY_POS_URL || "https://btcpay.snsgrillsmerida.com/apps/POS/pos",
  
  // Lightning Address (BTCPay nativa)
  lightningAddress: process.env.NEXT_PUBLIC_LIGHTNING_ADDRESS || "sns-grills@btcpay.snsgrillsmerida.com",
  
  // Dirección Bitcoin On-Chain
  onChainAddress: process.env.NEXT_PUBLIC_BTC_ONCHAIN_ADDRESS || "bc1q...",
  
  // Mercado Pago POS Link
  mercadoPagoPosLink: process.env.NEXT_PUBLIC_MERCADOPAGO_POS_URL || "https://mpago.la/...",
  
  // Stripe Payment Link (alternativa)
  stripePaymentLink: process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || "https://buy.stripe.com/...",
  
  // Método fiat preferido
  preferredFiatMethod: 'mercadopago' as 'mercadopago' | 'stripe',
};

// ============================================
// 🎯 TIPOS
// ============================================

type PaymentTab = 'lightning' | 'onchain' | 'fiat';

interface BTCPayPOSProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  productSlug?: string;
  amount?: number;
}

// ============================================
// 🏗️ COMPONENTE PRINCIPAL
// ============================================

export function BTCPayPOS({ isOpen, onClose, productName, productSlug, amount }: BTCPayPOSProps) {
  const [activeTab, setActiveTab] = useState<PaymentTab>('lightning');
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      
      // Feedback háptico en móvil
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(30);
      }
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Error al copiar:", err);
    }
  };

  const tabs: { id: PaymentTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { 
      id: 'lightning', 
      label: 'Lightning', 
      icon: <Zap size={16} />,
      badge: '-5%'
    },
    { 
      id: 'onchain', 
      label: 'On-Chain', 
      icon: <Coins size={16} />
    },
    { 
      id: 'fiat', 
      label: 'Tarjeta', 
      icon: <CreditCard size={16} />
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-charcoal-dark/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md bg-limestone-light dark:bg-charcoal-dark rounded-3xl shadow-2xl overflow-hidden border border-limestone-dark/20 dark:border-charcoal-light/20">
              
              {/* Header */}
              <div className="relative p-6 bg-gradient-to-br from-fire-orange/10 to-fire-red/10 dark:from-fire-orange/20 dark:to-fire-red/20 border-b border-limestone-dark/20 dark:border-charcoal-light/20">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/50 dark:bg-charcoal-light/50 hover:bg-white dark:hover:bg-charcoal-light transition-colors"
                  aria-label="Cerrar modal"
                >
                  <svg className="w-5 h-5 text-charcoal-dark dark:text-limestone-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-fire-orange/20 text-fire-orange">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h2 className="font-oswald text-2xl font-bold text-charcoal-dark dark:text-limestone-light">
                      Paga con Libertad
                    </h2>
                    <p className="font-inter text-sm text-earth-stone dark:text-limestone-medium">
                      {productName || 'Tu parrilla artesanal'}
                    </p>
                  </div>
                </div>

                {/* Badge de descuento BTC */}
                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 dark:bg-success/20 border border-success/20 dark:border-success/30">
                  <span className="text-success dark:text-fire-yellow font-oswald text-xs font-bold uppercase tracking-wider">
                    ⚡ 5% OFF pagando con Bitcoin
                  </span>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex p-2 gap-1 bg-limestone-medium/30 dark:bg-black/20 border-b border-limestone-dark/20 dark:border-charcoal-light/20">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'relative flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-oswald text-sm font-bold transition-all duration-300',
                      activeTab === tab.id
                        ? 'text-white'
                        : 'text-earth-stone dark:text-limestone-medium hover:text-charcoal-dark dark:hover:text-limestone-light'
                    )}
                  >
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activePaymentTab"
                        className="absolute inset-0 bg-gradient-to-r from-fire-orange to-fire-red rounded-xl shadow-lg shadow-fire-orange/30"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {tab.icon}
                      <span className="hidden sm:inline">{tab.label}</span>
                      {tab.badge && (
                        <span className="px-1.5 py-0.5 rounded bg-success text-white text-[10px] font-bold">
                          {tab.badge}
                        </span>
                      )}
                    </span>
                  </button>
                ))}
              </div>

              {/* Contenido dinámico */}
              <div className="p-6 min-h-[320px]">
                <AnimatePresence mode="wait">
                  
                  {/* TAB 1: LIGHTNING NETWORK */}
                  {activeTab === 'lightning' && (
                    <motion.div
                      key="lightning"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col items-center"
                    >
                      {/* Botón principal: Abrir POS de BTCPay */}
                      <a
                        href={CONFIG.btcpayPosLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full mb-6"
                      >
                        <Button 
                          variant="btc" 
                          size="xl" 
                          className="w-full shadow-xl shadow-fire-orange/40"
                        >
                          <Zap size={20} className="mr-2" fill="currentColor" />
                          Abrir Terminal de Pago
                          <ExternalLink size={16} className="ml-2" />
                        </Button>
                      </a>

                      {/* QR Code */}
                      <EmberQR 
                        value={CONFIG.btcpayPosLink}
                        label="ESCANEA PARA PAGAR"
                        size={220}
                      />

                      {/* Copiar Lightning Address */}
                      <div className="mt-6 w-full">
                        <p className="font-inter text-[11px] text-earth-stone dark:text-limestone-medium/60 uppercase tracking-widest mb-2 text-center">
                          O copia nuestra Lightning Address:
                        </p>
                        <button
                          onClick={() => handleCopy(CONFIG.lightningAddress)}
                          className={cn(
                            "w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 flex items-center justify-between group",
                            copied
                              ? "border-success bg-success/5 dark:bg-success/10"
                              : "border-limestone-dark/20 dark:border-charcoal-light/20 bg-white/50 dark:bg-charcoal-light/30 hover:border-fire-orange dark:hover:border-fire-orange"
                          )}
                        >
                          <code className="font-space-grotesk text-xs text-charcoal-dark dark:text-limestone-light truncate mr-2">
                            {CONFIG.lightningAddress}
                          </code>
                          {copied ? (
                            <Check size={18} className="text-success flex-shrink-0" />
                          ) : (
                            <Copy size={18} className="text-earth-stone dark:text-limestone-medium group-hover:text-fire-orange flex-shrink-0" />
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 2: BITCOIN ON-CHAIN */}
                  {activeTab === 'onchain' && (
                    <motion.div
                      key="onchain"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col items-center"
                    >
                      {/* Info box */}
                      <div className="w-full mb-6 p-4 rounded-xl bg-info/5 dark:bg-info/10 border border-info/20 dark:border-info/30">
                        <div className="flex items-start gap-3">
                          <ShieldCheck size={20} className="text-info flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-oswald text-xs font-bold text-info uppercase tracking-wider mb-1">
                              Transacción Segura
                            </p>
                            <p className="font-inter text-xs text-earth-stone dark:text-limestone-medium leading-relaxed">
                              Ideal para montos mayores. Confirmación en ~10-60 min.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* QR Code */}
                      <EmberQR 
                        value={CONFIG.onChainAddress}
                        label="ESCANEAR DIRECCIÓN"
                        size={220}
                      />

                      {/* Copiar dirección */}
                      <div className="mt-6 w-full">
                        <p className="font-inter text-[11px] text-earth-stone dark:text-limestone-medium/60 uppercase tracking-widest mb-2 text-center">
                          O copia manualmente:
                        </p>
                        <button
                          onClick={() => handleCopy(CONFIG.onChainAddress)}
                          className={cn(
                            "w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 flex items-center justify-between group",
                            copied
                              ? "border-success bg-success/5 dark:bg-success/10"
                              : "border-limestone-dark/20 dark:border-charcoal-light/20 bg-white/50 dark:bg-charcoal-light/30 hover:border-fire-orange dark:hover:border-fire-orange"
                          )}
                        >
                          <code className="font-space-grotesk text-[10px] text-charcoal-dark dark:text-limestone-light break-all mr-2 text-left">
                            {CONFIG.onChainAddress}
                          </code>
                          {copied ? (
                            <Check size={18} className="text-success flex-shrink-0" />
                          ) : (
                            <Copy size={18} className="text-earth-stone dark:text-limestone-medium group-hover:text-fire-orange flex-shrink-0" />
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 3: FIAT (Mercado Pago / Stripe) */}
                  {activeTab === 'fiat' && (
                    <motion.div
                      key="fiat"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col items-center"
                    >
                      {/* Info box */}
                      <div className="w-full mb-6 p-4 rounded-xl bg-warning/5 dark:bg-warning/10 border border-warning/20 dark:border-warning/30">
                        <div className="flex items-start gap-3">
                          <CreditCard size={20} className="text-warning flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-oswald text-xs font-bold text-warning uppercase tracking-wider mb-1">
                              Pago Tradicional
                            </p>
                            <p className="font-inter text-xs text-earth-stone dark:text-limestone-medium leading-relaxed">
                              Tarjeta de crédito/débito, transferencia bancaria. Sin descuento BTC.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Botón Mercado Pago */}
                      <a
                        href={CONFIG.mercadoPagoPosLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full mb-4"
                      >
                        <Button 
                          variant="secondary" 
                          size="xl" 
                          className="w-full"
                        >
                          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                          </svg>
                          Pagar con Mercado Pago
                          <ExternalLink size={16} className="ml-2" />
                        </Button>
                      </a>

                      {/* Botón Stripe (alternativa) */}
                      <a
                        href={CONFIG.stripePaymentLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full"
                      >
                        <Button 
                          variant="outline" 
                          size="xl" 
                          className="w-full"
                        >
                          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z"/>
                          </svg>
                          Pagar con Stripe
                          <ExternalLink size={16} className="ml-2" />
                        </Button>
                      </a>

                      {/* Nota de seguridad */}
                      <p className="mt-6 font-inter text-[10px] text-earth-stone dark:text-limestone-medium/60 text-center">
                        Serás redirigido a una pasarela de pago segura
                      </p>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* Footer con trust badges */}
              <div className="p-4 bg-limestone-medium/30 dark:bg-black/20 border-t border-limestone-dark/20 dark:border-charcoal-light/20">
                <div className="flex items-center justify-center gap-4 text-[10px] font-oswald text-earth-stone dark:text-limestone-medium/60 uppercase tracking-wider">
                  <div className="flex items-center gap-1">
                    <ShieldCheck size={12} />
                    <span>Pago Seguro</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap size={12} />
                    <span>Confirmación Instantánea</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Verificado</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}