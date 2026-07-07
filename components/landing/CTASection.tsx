'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, Zap, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/animations/MagneticButton';

export function CTASection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-charcoal-dark via-charcoal-light to-charcoal-dark">
      {/* Efectos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-fire-orange/10 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-fire-red/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-fire-yellow/10 rounded-full blur-3xl" />
      </div>

      <div className="container-sns relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Ícono de fuego */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
            className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-fire-orange to-fire-red shadow-2xl shadow-fire-orange/50"
          >
            <Flame size={40} className="text-white" strokeWidth={1.5} />
          </motion.div>

          {/* Título */}
          <h2 className="font-oswald text-4xl md:text-5xl lg:text-6xl font-bold text-limestone-light mb-6 leading-tight">
            ¿Listo para convertirte en{' '}
            <span className="text-gradient-fire">Grillmaster</span>?
          </h2>

          {/* Subtítulo */}
          <p className="font-inter text-lg md:text-xl text-limestone-medium mb-12 max-w-2xl mx-auto leading-relaxed">
            Agenda una demostración gratuita en nuestro showroom de Mérida. 
            Te mostraremos nuestras parrillas en acción y resolveremos todas tus dudas.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <MagneticButton strength={0.3}>
              <Button variant="primary" size="xl" asChild className="shadow-2xl shadow-fire-orange/40">
                <Link href="/asesoria">
                  <Zap size={20} className="mr-2" />
                  Agendar Demo Gratis
                </Link>
              </Button>
            </MagneticButton>

            <MagneticButton strength={0.3}>
              <Button
                variant="outline"
                size="xl"
                asChild
                className="bg-white/10 backdrop-blur-md border-white/30 text-limestone-light hover:bg-white/20 hover:border-fire-orange"
              >
                <Link href="https://wa.me/5219991234567" target="_blank">
                  <Phone size={20} className="mr-2" />
                  Hablar por WhatsApp
                </Link>
              </Button>
            </MagneticButton>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 text-limestone-dark">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="font-inter text-sm">Sin compromiso</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="font-inter text-sm">Asesoría personalizada</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="font-inter text-sm">Financiamiento disponible</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}