'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, ChevronDown, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EmberCanvas } from '@/components/animations/EmberCanvas';
import { MagneticButton } from '@/components/animations/MagneticButton';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal-dark"
    >
      {/* ============================================
          CAPA 1: Video/Imagen de Fondo
          ============================================ */}
      <div className="absolute inset-0 z-0">
        {/* Imagen de fondo (reemplazar con video cuando esté listo) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url('/images/hero/hero-background.jpg')`,
          }}
        />
        
        {/* Overlay cinematográfico con gradiente */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark/60 via-charcoal-dark/40 to-charcoal-dark/90" />
        
        {/* Overlay de fuego sutil (esquinas) */}
        <div className="absolute inset-0 bg-gradient-radial from-fire-orange/10 via-transparent to-transparent opacity-60" />
      </div>

      {/* ============================================
          CAPA 2: Canvas de Brasas Flotantes
          ============================================ */}
      <EmberCanvas className="absolute inset-0 z-10 pointer-events-none" />

      {/* ============================================
          CAPA 3: Efecto de Distorsión de Calor
          ============================================ */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-30">
        <div className="absolute inset-0 bg-gradient-to-t from-fire-orange/20 via-transparent to-transparent blur-3xl animate-pulse-slow" />
      </div>

      {/* ============================================
          CAPA 4: Contenido Principal
          ============================================ */}
      <div className="relative z-20 container-sns text-center px-6 py-20">
        
        {/* Badge superior - "Distribuidor Oficial" */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 flex justify-center"
        >
          <Badge variant="certified" size="lg" className="shadow-lg shadow-sns-blue/30">
            <Shield size={14} className="mr-2" />
            Distribuidor Oficial Slow 'N Sear®
          </Badge>
        </motion.div>

        {/* Título Principal con animación */}
        <div className="mb-6 overflow-hidden">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            className="font-oswald text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-[0.95] tracking-tight"
          >
            <span className="block">Arquitectos</span>
            <span className="block mt-2">
              del{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-gradient-fire">
                  Fuego
                </span>
                <Flame 
                  className="absolute -top-4 -right-8 w-12 h-12 text-fire-orange animate-flame-flicker hidden md:block"
                  strokeWidth={1.5}
                />
              </span>
            </span>
          </motion.h1>
        </div>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-inter text-lg md:text-xl lg:text-2xl text-limestone-light/90 max-w-3xl mx-auto mb-4 leading-relaxed"
        >
          Parrillas artesanales para los grillmasters de Mérida.
          <br className="hidden md:block" />
          <span className="text-fire-yellow font-medium">
            Kamados, Offset y accesorios premium.
          </span>
        </motion.p>

        {/* Sub-subtítulo con ubicación */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-inter text-sm md:text-base text-limestone-light/60 mb-12"
        >
          📍 Showroom en Mérida, Yucatán · 🚚 Envíos a toda la península
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <MagneticButton strength={0.3}>
            <Button variant="primary" size="xl" asChild className="shadow-2xl shadow-fire-orange/40">
              <Link href="/catalogo">
                <Flame size={20} className="mr-2" />
                Explorar Catálogo
              </Link>
            </Button>
          </MagneticButton>

          <MagneticButton strength={0.3}>
            <Button variant="outline" size="xl" asChild className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 hover:border-fire-orange">
              <Link href="/asesoria">
                <Zap size={20} className="mr-2" />
                Agendar Demo Gratis
              </Link>
            </Button>
          </MagneticButton>
        </motion.div>

        {/* Stats rápidos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto"
        >
          <div className="text-center">
            <div className="font-oswald text-3xl md:text-4xl font-bold text-fire-orange mb-1">
              50+
            </div>
            <div className="font-inter text-xs md:text-sm text-limestone-light/70 uppercase tracking-wider">
              Grillmasters Felices
            </div>
          </div>
          <div className="text-center border-x border-white/10">
            <div className="font-oswald text-3xl md:text-4xl font-bold text-fire-yellow mb-1">
              15+
            </div>
            <div className="font-inter text-xs md:text-sm text-limestone-light/70 uppercase tracking-wider">
              Modelos Premium
            </div>
          </div>
          <div className="text-center">
            <div className="font-oswald text-3xl md:text-4xl font-bold text-flame-glow mb-1">
              100%
            </div>
            <div className="font-inter text-xs md:text-sm text-limestone-light/70 uppercase tracking-wider">
              Garantía SnS
            </div>
          </div>
        </motion.div>
      </div>

      {/* ============================================
          CAPA 5: Indicador de Scroll
          ============================================ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-limestone-light/60"
        >
          <span className="font-oswald text-xs uppercase tracking-widest">
            Descubre más
          </span>
          <ChevronDown size={24} className="animate-bounce" />
        </motion.div>
      </motion.div>

      {/* ============================================
          CAPA 6: Bordes Decorativos de Fuego
          ============================================ */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-limestone-light to-transparent z-30 pointer-events-none" />
    </section>
  );
}