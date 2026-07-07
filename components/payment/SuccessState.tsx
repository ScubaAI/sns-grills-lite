'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Flame, Zap, MessageCircle, Calendar, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface SuccessStateProps {
  method: string;
  reference: string;
  amount: string;
  product: string;
}

export function SuccessState({ method, reference, amount, product }: SuccessStateProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Activar confetti después de 500ms
    const timer = setTimeout(() => setShowConfetti(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const getMethodLabel = (method: string) => {
    switch (method) {
      case 'lightning': return 'Lightning Network';
      case 'onchain': return 'Bitcoin On-Chain';
      case 'mercadopago': return 'Mercado Pago';
      case 'stripe': return 'Stripe';
      default: return 'Bitcoin';
    }
  };

  const isBTC = method === 'lightning' || method === 'onchain';

  return (
    <div className="relative">
      {/* Confetti de brasas (solo en éxito) */}
      {showConfetti && <EmberConfetti />}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card variant="default" padding="lg" className="text-center overflow-hidden">
          <CardContent className="p-8 md:p-12">
            
            {/* Icono animado */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}
              className="mb-6 flex justify-center"
            >
              <div className="relative">
                <CheckCircle size={100} className="text-success" strokeWidth={1.5} />
                
                {/* Llama decorativa */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -top-3 -right-3"
                >
                  <Flame size={32} className="text-fire-orange animate-flame-flicker" />
                </motion.div>

                {/* Glow effect */}
                <div className="absolute inset-0 bg-success/20 blur-3xl -z-10" />
              </div>
            </motion.div>

            {/* Título */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark mb-4"
            >
              ¡Pago Confirmado!
            </motion.h1>

            {/* Mensaje */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-inter text-lg text-earth-stone mb-8 max-w-md mx-auto"
            >
              Tu pago con <span className="text-fire-orange font-semibold">{getMethodLabel(method)}</span> fue recibido exitosamente.
            </motion.p>

            {/* Badge de descuento BTC */}
            {isBTC && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/20"
              >
                <Zap size={16} className="text-success" />
                <span className="font-oswald text-sm font-bold text-success uppercase tracking-wider">
                  5% de descuento aplicado
                </span>
              </motion.div>
            )}

            {/* Detalles del pago */}
            {(reference || amount || product) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mb-8 p-6 rounded-xl bg-limestone-medium/50 border border-limestone-dark/20"
              >
                <h3 className="font-oswald text-sm font-semibold text-earth-brown uppercase tracking-wider mb-4">
                  Detalles del Pago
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

            {/* Próximos pasos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mb-8"
            >
              <h3 className="font-oswald text-xl font-bold text-charcoal-dark mb-4">
                ¿Qué sigue ahora?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-limestone-dark/20">
                  <div className="p-2 rounded-lg bg-fire-orange/10 text-fire-orange flex-shrink-0">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="font-oswald text-sm font-bold text-charcoal-dark mb-1">
                      Te contactaremos
                    </p>
                    <p className="font-inter text-xs text-earth-stone">
                      En menos de 24h por WhatsApp
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-limestone-dark/20">
                  <div className="p-2 rounded-lg bg-fire-orange/10 text-fire-orange flex-shrink-0">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="font-oswald text-sm font-bold text-charcoal-dark mb-1">
                      Agenda tu demo
                    </p>
                    <p className="font-inter text-xs text-earth-stone">
                      Ven a conocer tu parrilla
                    </p>
                  </div>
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
                <a href="https://wa.me/5219991234567?text=Hola,%20acabo%20de%20realizar%20un%20pago%20y%20quiero%20confirmar%20los%20detalles" target="_blank">
                  <MessageCircle size={20} className="mr-2" />
                  Confirmar por WhatsApp
                </a>
              </Button>

              <Button variant="outline" size="xl" className="flex-1" asChild>
                <a href="/catalogo">
                  <ShoppingBag size={20} className="mr-2" />
                  Ver más productos
                </a>
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

// ============================================
//  CONFETTI DE BRASAS
// ============================================

function EmberConfetti() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 2,
    duration: Math.random() * 3 + 2,
    size: Math.random() * 8 + 4,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ 
            y: -20, 
            x: `${particle.x}%`,
            opacity: 0 
          }}
          animate={{ 
            y: '100vh',
            opacity: [0, 1, 1, 0]
          }}
          transition={{ 
            delay: particle.delay,
            duration: particle.duration,
            ease: 'easeOut'
          }}
          className="absolute"
        >
          <div
            className="rounded-full bg-fire-orange"
            style={{
              width: particle.size,
              height: particle.size,
              boxShadow: '0 0 10px rgba(232, 93, 4, 0.8)',
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}