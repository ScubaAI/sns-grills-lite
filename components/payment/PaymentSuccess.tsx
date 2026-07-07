'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Flame, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface PaymentSuccessProps {
  paymentMethod: 'lightning' | 'onchain' | 'fiat';
  onClose: () => void;
}

export function PaymentSuccess({ paymentMethod, onClose }: PaymentSuccessProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-charcoal-dark/90 backdrop-blur-sm"
    >
      <div className="max-w-md w-full bg-limestone-light dark:bg-charcoal-dark rounded-3xl p-8 text-center shadow-2xl">
        
        {/* Icono animado */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="mb-6 flex justify-center"
        >
          <div className="relative">
            <CheckCircle size={80} className="text-success" />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -top-2 -right-2"
            >
              <Flame size={24} className="text-fire-orange animate-flame-flicker" />
            </motion.div>
          </div>
        </motion.div>

        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-oswald text-3xl font-bold text-charcoal-dark dark:text-limestone-light mb-4"
        >
          ¡Pago Confirmado!
        </motion.h2>

        {/* Mensaje */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-inter text-earth-stone dark:text-limestone-medium mb-6"
        >
          {paymentMethod === 'lightning' && (
            <>
              Tu pago con <span className="text-fire-orange font-semibold">Lightning Network</span> fue recibido instantáneamente.
            </>
          )}
          {paymentMethod === 'onchain' && (
            <>
              Tu transacción <span className="text-fire-orange font-semibold">On-Chain</span> está siendo confirmada. Te notificaremos cuando esté lista.
            </>
          )}
          {paymentMethod === 'fiat' && (
            <>
              Tu pago con <span className="text-fire-orange font-semibold">tarjeta</span> fue procesado exitosamente.
            </>
          )}
        </motion.p>

        {/* Badge de descuento BTC */}
        {paymentMethod !== 'fiat' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 dark:bg-success/20 border border-success/20 dark:border-success/30"
          >
            <Zap size={16} className="text-success" />
            <span className="font-oswald text-sm font-bold text-success uppercase tracking-wider">
              5% de descuento aplicado
            </span>
          </motion.div>
        )}

        {/* Botón de cierre */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button variant="primary" size="xl" onClick={onClose} className="w-full">
            Continuar
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}