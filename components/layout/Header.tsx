'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Flame, Phone } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';

// ============================================
// 🧭 NAVEGACIÓN
// ============================================

const navigation = [
  { name: 'Inicio', href: '/' },
  { name: 'Catálogo', href: '/catalogo' },
  { name: 'Blog', href: '/blog' },
  { name: 'Eventos', href: '/eventos' },
  { name: 'Nosotros', href: '/nosotros' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloquear scroll del body cuando el menú está abierto
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Cerrar con tecla Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-limestone-light/95 dark:bg-charcoal-dark/95 backdrop-blur-xl shadow-md shadow-earth-brown/10'
          : 'bg-transparent'
      )}
    >
      <div className="container-sns">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Flame 
                className="w-10 h-10 text-fire-orange group-hover:animate-flame-flicker transition-all duration-300" 
                strokeWidth={1.5}
              />
              <div className="absolute inset-0 bg-fire-orange/20 blur-xl group-hover:bg-fire-orange/40 transition-all duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-oswald text-2xl font-bold text-charcoal-dark dark:text-limestone-light leading-none">
                SnS Grills
              </span>
              <span className="font-inter text-xs text-earth-stone dark:text-limestone-dark leading-none mt-1">
                Mérida
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-oswald text-sm font-medium text-earth-brown dark:text-limestone-medium hover:text-fire-orange dark:hover:text-fire-orange transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-fire-orange group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="primary" size="default" asChild>
              <Link href="/asesoria">
                Agendar Demo
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button - animación morphing */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-earth-brown dark:text-limestone-light hover:bg-limestone-medium dark:hover:bg-charcoal-light transition-colors relative"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} strokeWidth={2.5} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} strokeWidth={2.5} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop - efecto humo */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-charcoal-dark/60 dark:bg-black/70 backdrop-blur-sm md:hidden"
            />

            {/* Dropdown Menu - efecto "stoneReveal" */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, scale: 0.98, filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute top-20 left-0 right-0 z-50 bg-limestone-light dark:bg-charcoal-dark border-t border-limestone-dark/30 dark:border-charcoal-light/30 shadow-2xl shadow-fire-orange/5 md:hidden"
            >
              <nav className="container-sns py-8 flex flex-col gap-1">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      delay: 0.05 + index * 0.06,
                      duration: 0.4,
                      ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-oswald text-2xl font-semibold uppercase tracking-wide text-charcoal-dark dark:text-limestone-light hover:text-fire-orange dark:hover:text-fire-orange transition-colors py-3 block border-b border-limestone-dark/20 dark:border-charcoal-light/20 last:border-b-0"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                
                {/* CTA con efecto emberGlow */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="mt-6 flex flex-col gap-3"
                >
                  <Button variant="primary" size="lg" asChild className="w-full animate-ember-glow">
                    <Link href="/asesoria" onClick={() => setIsMobileMenuOpen(false)}>
                      Agendar Demo
                    </Link>
                  </Button>
                  <Link
                    href="https://wa.me/5219991234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 font-oswald text-sm font-semibold uppercase tracking-wider text-fire-orange hover:text-fire-red dark:text-fire-orange dark:hover:text-fire-red transition-colors py-3"
                  >
                    <Phone size={16} />
                    WhatsApp
                  </Link>
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}