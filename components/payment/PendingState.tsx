'use client';

import { motion } from 'framer-motion';
import { Clock, Zap, MessageCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface PendingStateProps {
  method: string;
  reference: string;
  amount: string;
  product: string;
}

export function PendingState({ method, reference, amount, product }: PendingStateProps) {
  const getMethodLabel = (method: string) => {
    switch (method) {
      case 'onchain': return 'Bitcoin On-Chain';
      case 'mercadopago': return 'Mercado Pago';
      case 'stripe': return 'Stripe';
      default: return 'tu pago';
    }
  };

  const getEstimatedTime = (method: string) => {
    switch (method) {
      case 'onchain': return '10-60 minutos';
      case 'mercadopago': return '5-15 minutos';
      case 'stripe': return 'Instantáneo';
      default: return 'Poco tiempo';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card variant="default" padding="lg" className="text-center">
        <CardContent className="p-8 md:p-12">
          
          {/* Icono animado */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="mb-6 flex justify-center"
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-warning/10 flex items-center justify-center">
                <Clock size={48} className="text-warning animate-pulse-slow" />
              </div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-warning/20 blur-3xl -z-10" />
            </div>
          </motion.div>

          {/* Título */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark mb-4"
          >
            Pago en Proceso
          </motion.h1>

          {/* Mensaje */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-inter text-lg text-earth-stone mb-8 max-w-md mx-auto"
          >
            Tu pago con <span className="text-fire-orange font-semibold">{getMethodLabel(method)}</span> está siendo procesado.
          </motion.p>

          {/* Tiempo estimado */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warning/10 border border-warning/20"
          >
            <Clock size={16} className="text-warning" />
            <span className="font-oswald text-sm font-bold text-warning uppercase tracking-wider">
              Tiempo estimado: {getEstimatedTime(method)}
            </span>
          </motion.div>

          {/* Detalles del pago */}
          {(reference || amount || product) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8 p-6 rounded-xl bg-limestone-medium/50 border border-limestone-dark/20"
            >
              <h3 className="font-oswald text-sm font-semibold text-earth-brown uppercase tracking-wider mb-4">
                Detalles de la Transacción
              </h3>
              
              <div className="space-y-3 text-left">
                {product && (
                  <div className="flex justify-between items-center">
                    <span className="font-inter text-sm text-earth-stone">Producto:</span>
                    <span className="font-oswald text-sm font-bold text-charcoal-dark">{product}</span>
                  </div>
                )}
                {amount && (
                  <div className="flex justify-between items-center">
                    <span className="font-inter text-sm text-earth-stone">Monto:</span>
                    <span className="font-oswald text-lg font-bold text-fire-red">${amount} MXN</span>
                  </div>
                )}
                {reference && (
                  <div className="flex justify-between items-center">
                    <span className="font-inter text-sm text-earth-stone">Referencia:</span>
                    <code className="font-mono text-xs text-charcoal-dark bg-white px-2 py-1 rounded">
                      {reference}
                    </code>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Información adicional */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-8 p-6 rounded-xl bg-info/5 border border-info/20"
          >
            <div className="flex items-start gap-3 text-left">
              <CheckCircle size={20} className="text-info flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-oswald text-sm font-bold text-info uppercase tracking-wider mb-1">
                  ¿Qué está pasando?
                </p>
                <p className="font-inter text-sm text-earth-stone leading-relaxed">
                  {method === 'onchain' 
                    ? 'Las transacciones Bitcoin On-Chain requieren confirmaciones de la red. Normalmente se completa en 10-60 minutos.'
                    : 'Estamos verificando tu pago con la pasarela. Recibirás confirmación pronto.'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Botones de acción */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Button variant="primary" size="xl" className="flex-1" asChild>
              <a href="https://wa.me/5219991234567?text=Hola,%20mi%20pago%20está%20pendiente%20de%20confirmación.%20Referencia:%20{reference}" target="_blank">
                <MessageCircle size={20} className="mr-2" />
                Consultar por WhatsApp
              </a>
            </Button>

            <Button variant="outline" size="xl" className="flex-1" asChild>
              <a href="/catalogo">
                Seguir navegando
              </a>
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}