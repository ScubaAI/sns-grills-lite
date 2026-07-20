'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, X, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const CAL_LINK = process.env.NEXT_PUBLIC_CALCOM_EMBED_URL || 'https://cal.com/sns-grills-merida/demostracion';

export function ScheduleDemoButton({
  children,
  className,
  buttonLabel = 'Agendar Demo',
}: {
  children?: React.ReactNode;
  className?: string;
  buttonLabel?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const container = containerRef.current;
    let scriptElement: HTMLScriptElement | null = null;
    let timeoutId: NodeJS.Timeout;

    const initCal = () => {
      if (!container || !window.Cal) return;

      window.Cal('init', {
        origin: 'https://cal.com',
      });

      window.Cal('inline', {
        elementOrSelector: container,
        calLink: CAL_LINK.replace('https://cal.com/', ''),
        layout: 'month_view',
        config: {
          name: '',
          email: '',
          guests: [],
          notes: '',
        },
        theme: 'light',
      });

      timeoutId = setTimeout(() => setIsLoaded(true), 1500);
    };

    const loadCalEmbed = () => {
      if (typeof window === 'undefined') return;
      if (window.Cal) {
        initCal();
        return;
      }

      scriptElement = document.createElement('script');
      scriptElement.src = 'https://app.cal.com/embed/embed.js';
      scriptElement.async = true;
      scriptElement.onload = initCal;
      scriptElement.onerror = () => setIsLoaded(true);
      document.body.appendChild(scriptElement);
    };

    loadCalEmbed();

    return () => {
      clearTimeout(timeoutId);
      if (scriptElement && scriptElement.parentNode) {
        scriptElement.parentNode.removeChild(scriptElement);
      }
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [isOpen]);

  return (
    <>
      <Button
        variant="primary"
        size="xl"
        onClick={() => setIsOpen(true)}
        className={className}
      >
        <Calendar size={20} className="mr-2" />
        {children || buttonLabel}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-charcoal-dark/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="w-full max-w-3xl bg-limestone-light dark:bg-charcoal-dark rounded-3xl shadow-2xl overflow-hidden border border-limestone-dark/20 dark:border-charcoal-light/20 max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between p-4 border-b border-limestone-dark/20 dark:border-charcoal-light/20">
                  <h3 className="font-oswald text-lg font-bold text-charcoal-dark dark:text-limestone-light">
                    Agenda tu demostración
                  </h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full hover:bg-limestone-medium dark:hover:bg-charcoal-light transition-colors"
                    aria-label="Cerrar"
                  >
                    <X size={20} className="text-earth-stone" />
                  </button>
                </div>

                <div className="relative flex-1 overflow-auto p-4">
                  {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-limestone-light/80 z-10">
                      <div className="text-center">
                        <div className="w-8 h-8 border-4 border-fire-orange border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                        <p className="font-inter text-sm text-earth-stone">Cargando calendario...</p>
                      </div>
                    </div>
                  )}

                  <div
                    ref={containerRef}
                    className="w-full rounded-xl overflow-hidden"
                    style={{ minHeight: '600px' }}
                  />

                  {isLoaded && (
                    <div className="mt-4 text-center">
                      <p className="font-inter text-xs text-earth-stone mb-3">
                        ¿Problemas con el calendario?
                      </p>
                      <a
                        href={CAL_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-fire-orange hover:text-fire-red transition-colors"
                      >
                        Abrir en nueva pestaña
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
