'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Phone, Flame } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [activeSede, setActiveSede] = useState<'showroom' | 'bodega' | null>(null);
  
  // URL por defecto (Android / Escritorio)
  const [downloadUrl, setDownloadUrl] = useState("https://play.google.com/store/search?q=bull%20bitcoin&c=apps&hl=en");

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isApple = /iphone|ipad|ipod|macintosh/.test(userAgent);

    if (isApple) {
      setDownloadUrl("https://apps.apple.com/us/app/bull-bitcoin/id6743380972");
    }
  }, []);

  return (
    <footer className="relative bg-limestone-light dark:bg-charcoal-dark border-t border-limestone-dark/20 dark:border-charcoal-light/20 pt-16 pb-8 transition-colors duration-1000 overflow-hidden">
      
      {/* Textura de fondo sutil */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('/textures/stone-pattern.png')] mix-blend-multiply dark:mix-blend-screen" aria-hidden="true" />

      <div className="container-sns relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-12">
          
          {/* Columna 1: Branding y Sponsor */}
          <div className="text-center md:text-left flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
                <Flame className="w-10 h-10 text-fire-orange" strokeWidth={1.5} />
                <div>
                  <h3 className="font-oswald text-3xl font-bold text-charcoal-dark dark:text-limestone-light">
                    SnS Grills
                  </h3>
                  <p className="font-inter text-xs text-earth-stone dark:text-limestone-dark">
                    Mérida
                  </p>
                </div>
              </div>
              <p className="font-inter text-sm text-earth-stone dark:text-limestone-medium mb-6 leading-relaxed max-w-xs mx-auto md:mx-0">
                Arquitectos del fuego. Distribuidor oficial de parrillas artesanales Slow 'N Sear en Yucatán.
              </p>
            </div>
            
            {/* Bloque Premium: Patrocinador Oficial & Wallet Partner */}
            <div className="flex flex-col gap-4 mt-2 items-center md:items-start">
              {/* Botón Sponsor */}
              <motion.a 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={downloadUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative w-full md:w-auto inline-flex items-center justify-between gap-3 px-4 py-3 rounded-xl 
                  bg-white dark:bg-charcoal-light 
                  border border-fire-orange/40 dark:border-fire-orange/50 
                  shadow-[0_4px_12px_rgba(232,93,4,0.05)] dark:shadow-[0_0_15px_rgba(232,93,4,0.15)] 
                  hover:border-fire-orange dark:hover:border-fire-orange
                  transition-all duration-300"
              >
                <div className="flex items-center gap-3 text-left">
                  <span className="text-2xl group-hover:animate-bounce">🐂</span>
                  <div>
                    <p className="font-oswald text-[10px] text-fire-orange dark:text-fire-yellow uppercase tracking-widest font-bold">
                      ¿Sin Bitcoin? Descarga la Wallet
                    </p>
                    <p className="font-inter text-xs font-bold text-charcoal-dark dark:text-limestone-light flex items-center gap-1">
                      Bull Bitcoin <span className="font-normal text-earth-stone dark:text-limestone-medium text-[10px]">⚡ Lightning</span>
                    </p>
                  </div>
                </div>
                <ExternalLink size={14} className="text-fire-orange dark:text-fire-yellow group-hover:translate-x-1 transition-transform" />
              </motion.a>

              {/* Tutorial Button */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.youtube.com/watch?v=la0WnXwyI8c"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full md:w-auto inline-flex items-center justify-between gap-3 px-4 py-3 rounded-xl 
                  bg-white dark:bg-charcoal-light 
                  border border-fire-red/40 dark:border-fire-red/50 
                  shadow-[0_4px_12px_rgba(220,47,2,0.05)] dark:shadow-[0_0_15px_rgba(220,47,2,0.15)] 
                  hover:border-fire-red dark:hover:border-fire-red
                  transition-all duration-300"
              >
                <div className="flex items-center gap-3 text-left">
                  <span className="text-2xl group-hover:animate-pulse">📺</span>
                  <div>
                    <p className="font-oswald text-[10px] text-fire-red dark:text-fire-orange uppercase tracking-widest font-bold">
                      Aprende con Bull Bitcoin
                    </p>
                    <p className="font-inter text-xs font-bold text-charcoal-dark dark:text-limestone-light flex items-center gap-1">
                      Tutorial Oficial <span className="font-normal text-earth-stone dark:text-limestone-medium text-[10px]">del Partner</span>
                    </p>
                  </div>
                </div>
                <ExternalLink size={14} className="text-fire-red dark:text-fire-orange group-hover:translate-x-1 transition-transform" />
              </motion.a>

              {/* Firma de Desarrollador */}
              <div className="inline-block px-4 py-2 rounded-lg bg-white/40 dark:bg-charcoal-dark/40 border border-fire-orange/10 dark:border-fire-orange/10 text-center md:text-left">
                <p className="font-oswald text-[11px] text-earth-stone dark:text-limestone-medium uppercase tracking-wider">
                  Desarrollado por{" "}
                  <a 
                    href="https://www.aceptabitcoin.org" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-fire-orange dark:text-fire-yellow hover:underline font-bold transition-colors"
                  >
                    AceptaBitcoin.org
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Columna 2: Ubicaciones */}
          <div className="text-center flex flex-col justify-center items-center">
            <h4 className="font-oswald text-lg text-charcoal-dark dark:text-limestone-light mb-6 font-semibold flex items-center gap-2">
              <MapPin size={18} className="text-fire-orange dark:text-fire-yellow" />
              Nuestras Sedes
            </h4>
            <div className="flex flex-col gap-4 w-full max-w-xs items-center">
              
              {/* Showroom */}
              <motion.div 
                whileHover={{ x: 5 }}
                onClick={() => setActiveSede(activeSede === 'showroom' ? null : 'showroom')}
                className={`w-full rounded-xl border transition-all duration-300 cursor-pointer ${
                  activeSede === 'showroom' 
                    ? 'bg-white dark:bg-charcoal-light border-fire-orange dark:border-fire-yellow shadow-md' 
                    : 'bg-white/60 dark:bg-charcoal-light/60 border-fire-orange/20 dark:border-limestone-medium/10'
                }`}
                onMouseEnter={() => setActiveSede('showroom')}
                onMouseLeave={() => setActiveSede(null)}
              >
                <Link 
                  href="https://www.google.com/maps/place/?q=place_id:PLACEHOLDER_SHOWROOM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-5 py-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-left">
                      <span className="text-xl">🔥</span>
                      <div>
                        <span className="block font-inter text-sm font-bold text-charcoal-dark dark:text-limestone-light">Showroom</span>
                        <span className="block font-inter text-[11px] text-earth-stone dark:text-limestone-medium">Col. García Ginerés, Mérida</span>
                      </div>
                    </div>
                    <ExternalLink size={14} className={`text-fire-orange dark:text-fire-yellow transition-transform duration-300 ${activeSede === 'showroom' ? 'translate-x-1' : ''}`} />
                  </div>
                </Link>
              </motion.div>

              {/* Bodega */}
              <motion.div 
                whileHover={{ x: 5 }}
                onClick={() => setActiveSede(activeSede === 'bodega' ? null : 'bodega')}
                className={`w-full rounded-xl border transition-all duration-300 cursor-pointer ${
                  activeSede === 'bodega' 
                    ? 'bg-white dark:bg-charcoal-light border-fire-orange dark:border-fire-yellow shadow-md' 
                    : 'bg-white/60 dark:bg-charcoal-light/60 border-fire-orange/20 dark:border-limestone-medium/10'
                }`}
                onMouseEnter={() => setActiveSede('bodega')}
                onMouseLeave={() => setActiveSede(null)}
              >
                <Link 
                  href="https://www.google.com/maps/place/?q=place_id:PLACEHOLDER_BODEGA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-5 py-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-left">
                      <span className="text-xl">📦</span>
                      <div>
                        <span className="block font-inter text-sm font-bold text-charcoal-dark dark:text-limestone-light">Bodega</span>
                        <span className="block font-inter text-[11px] text-earth-stone dark:text-limestone-medium">Zona Industrial, Mérida</span>
                      </div>
                    </div>
                    <ExternalLink size={14} className={`text-fire-orange dark:text-fire-yellow transition-transform duration-300 ${activeSede === 'bodega' ? 'translate-x-1' : ''}`} />
                  </div>
                </Link>
              </motion.div>

            </div>
          </div>

          {/* Columna 3: Contacto y Redes */}
          <div className="text-center md:text-right flex flex-col justify-between items-center md:items-end">
            <div>
              <h4 className="font-oswald text-lg text-charcoal-dark dark:text-limestone-light mb-6 font-semibold flex items-center gap-2 md:justify-end">
                <Phone size={18} className="text-fire-orange dark:text-fire-yellow" />
                Conecta con Nosotros
              </h4>
              
              {/* WhatsApp Corporativo */}
              <Link 
                href="https://wa.me/5219991234567"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-success/10 dark:bg-success/20 text-success dark:text-fire-yellow hover:bg-success hover:text-white dark:hover:bg-fire-yellow dark:hover:text-charcoal-dark transition-all duration-300 font-inter text-sm font-bold shadow-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                +52 1 999 123 4567
              </Link>
            </div>

            {/* Iconos Sociales */}
            <div className="flex gap-4 mb-4">
              <a 
                href="https://www.facebook.com/snsgrillsmerida" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white dark:bg-charcoal-light text-charcoal-dark dark:text-limestone-light hover:bg-[#1877F2] hover:text-white transition-all duration-300 shadow-sm border border-fire-orange/10 dark:border-limestone-medium/5"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              
              <a 
                href="https://www.instagram.com/snsgrillsmerida" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white dark:bg-charcoal-light text-charcoal-dark dark:text-limestone-light hover:bg-[#E4405F] hover:text-white transition-all duration-300 shadow-sm border border-fire-orange/10 dark:border-limestone-medium/5"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.849.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.849.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              
              <a 
                href="https://www.tiktok.com/@snsgrillsmerida" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white dark:bg-charcoal-light text-charcoal-dark dark:text-limestone-light hover:bg-black hover:text-white transition-all duration-300 shadow-sm border border-fire-orange/10 dark:border-limestone-medium/5"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005.8 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.84-.1z"/>
                </svg>
              </a>
            </div>
            
            {/* Badge Bitcoin */}
            <div className="mt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 dark:bg-success/20 text-success dark:text-fire-yellow text-xs font-oswald font-medium border border-success/20 dark:border-fire-yellow/20">
                ⚡ Bitcoin Lightning Network Accepted
              </span>
            </div>
          </div>
        </div>

        {/* Zona Staff - Acceso Discreto */}
        <div className="mt-8 pt-6 border-t border-fire-orange/10 dark:border-limestone-medium/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Link Zona Staff */}
            <a
              href="https://btcpay-c092a-u74190.vm.elestio.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg 
                         bg-white/40 dark:bg-charcoal-dark/40 
                         border border-fire-orange/10 dark:border-limestone-medium/10
                         hover:border-fire-orange/30 dark:hover:border-fire-yellow/30
                         transition-all duration-300"
              title="Acceso exclusivo para staff de SnS Grills Mérida"
            >
              <svg 
                className="w-4 h-4 text-earth-stone dark:text-limestone-medium group-hover:text-fire-orange dark:group-hover:text-fire-yellow transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="font-oswald text-xs text-earth-stone dark:text-limestone-medium group-hover:text-charcoal-dark dark:group-hover:text-limestone-light uppercase tracking-wider font-medium">
                Zona Staff
              </span>
            </a>

            {/* Badge de Seguridad */}
            <div className="flex items-center gap-2 text-[10px] font-oswald text-earth-stone dark:text-limestone-medium/60">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Acceso seguro vía BTCPay Server</span>
            </div>
          </div>
        </div>

        {/* Copyright Final */}
        <div className="border-t border-fire-orange/10 dark:border-fire-yellow/10 pt-8 text-center">
          <p className="font-inter text-xs text-earth-stone dark:text-limestone-medium/60">
            © {currentYear} SnS Grills Mérida. Todos los derechos reservados.
          </p>
          <p className="font-oswald text-[10px] text-earth-stone/60 dark:text-limestone-medium/40 mt-1">
            Hecho con 🔥, 🥩 y ⚡ en Mérida, Yucatán
          </p>
        </div>
      </div>
    </footer>
  );
}