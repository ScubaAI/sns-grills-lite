'use client';

import { motion } from 'framer-motion';
import { XCircle, AlertCircle, RefreshCcw, MessageCircle, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

interface ErrorStateProps {
  status: 'error' | 'expired';
  method: string;
  reference: string;
}

export function ErrorState({ status, method, reference }: ErrorStateProps) {
  const getMethodLabel = (method: string) => {
    switch (method) {
      case 'lightning': return 'Lightning Network';
      case 'onchain': return 'Bitcoin On-Chain';
      case 'mercadopago': return 'Mercado Pago';
      case 'stripe': return 'Stripe';
      default: return 'tu pago';
    }
  };

  const getTitle = (status: string) => {
    return status === 'expired' ? 'Pago Expirado' : 'Pago Fallido';
  };

  const getMessage = (status: string, method: string) => {
    if (status === 'expired') {
      return `Tu pago con ${getMethodLabel(method)} expiró antes de ser confirmado. No se realizó ningún cargo.`;
    }
    return `Hubo un problema al procesar tu pago con ${getMethodLabel(method)}. No se realizó ningún cargo.`;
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
              <div className="w-24 h-24 rounded-full bg-error/10 flex items-center justify-center">
                {status === 'expired' ? (
                  <AlertCircle size={48} className="text-error" />
                ) : (
                  <XCircle size={48} className="text-error" />
                )}
              </div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-error/20 blur-3xl -z-10" />
            </div>
          </motion.div>

          {/* Título */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark mb-4"
          >
            {getTitle(status)}
          </motion.h1>

          {/* Mensaje */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-inter text-lg text-earth-stone mb-8 max-w-md mx-auto"
          >
            {getMessage(status, method)}
          </motion.p>

          {/* Referencia (si existe) */}
          {reference && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-8 p-4 rounded-xl bg-limestone-medium/50 border border-limestone-dark/20"
            >
              <p className="font-inter text-xs text-earth-stone mb-1">Referencia:</p>
              <code className="font-mono text-sm text-charcoal-dark bg-white px-3 py-1 rounded">
                {reference}
              </code>
            </motion.div>
          )}

          {/* Información de ayuda */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-8 p-6 rounded-xl bg-error/5 border border-error/20"
          >
            <div className="flex items-start gap-3 text-left">
              <AlertCircle size={20} className="text-error flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-oswald text-sm font-bold text-error uppercase tracking-wider mb-1">
                  Posibles causas
                </p>
                <ul className="font-inter text-sm text-earth-stone space-y-1 list-disc list-inside">
                  {status === 'expired' ? (
                    <>
                      <li>El tiempo de pago excedió el límite</li>
                      <li>La factura Lightning expiró</li>
                      <li>No se completó la transacción a tiempo</li>
                    </>
                  ) : (
                    <>
                      <li>Fondos insuficientes</li>
                      <li>Problema con la pasarela de pago</li>
                      <li>Error en la red o conexión</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Botones de acción */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Button variant="primary" size="xl" className="flex-1" asChild>
              <a href="/catalogo">
                <RefreshCcw size={20} className="mr-2" />
                Intentar de nuevo
              </a>
            </Button>

            <Button variant="outline" size="xl" className="flex-1" asChild>
              <a href="https://wa.me/5219991234567?text=Hola,%20tuve%20un%20problema%20con%20mi%20pago.%20Referencia:%20{reference}" target="_blank">
                <MessageCircle size={20} className="mr-2" />
                Ayuda por WhatsApp
              </a>
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}