'use client';

import { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

// ============================================
// ⚙️ CONFIGURACIÓN DE CAL.COM
// ============================================

const CAL_LINK = process.env.NEXT_PUBLIC_CALCOM_EMBED_URL || 'https://cal.com/sns-grills-merida/demostracion';

// ============================================
// 🏗️ COMPONENTE PRINCIPAL
// ============================================

export function DemoForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInitialized = useRef(false);

  useEffect(() => {
    // Evitar inicialización doble en StrictMode
    if (isInitialized.current) return;
    
    const container = containerRef.current;
    if (!container) return;

    // Cargar script de Cal.com
    const loadCalEmbed = () => {
      if (typeof window === 'undefined') return;
      if ((window as any).Cal) {
        initializeCal();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://app.cal.com/embed/embed.js';
      script.async = true;
      script.onload = initializeCal;
      document.body.appendChild(script);
    };

    const initializeCal = () => {
      if (!container || !(window as any).Cal) return;

      (window as any).Cal('init', {
        origin: 'https://cal.com',
      });

      (window as any).Cal('inline', {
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

      // Escuchar eventos de Cal.com
      (window as any).Cal('on', {
        action: 'bookingSuccessful',
        callback: async (event: any) => {
          console.log('Booking successful:', event);

          // Capturar lead en BD
          try {
            const booking = event?.data || {};
            const attendee = booking.attendees?.[0] || {};

            await fetch('/api/leads', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                name: attendee.name || '',
                email: attendee.email || '',
                phone: attendee.phone || null,
                source: 'demo',
                message: `Demo solicitada para: ${booking.startTime || 'Flexible'}`,
                metadata: {
                  preferredDate: booking.startTime || null,
                  grillType: booking.responses?.['grill-type'] || null,
                },
              }),
            });
          } catch (error) {
            console.error('Error al guardar lead de demo:', error);
          }

          // Analytics
          if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'demo_scheduled', {
              event_category: 'conversion',
              event_label: 'Cal.com Demo',
            });
          }
        },
      });

      isInitialized.current = true;
    };

    loadCalEmbed();

    // Cleanup
    return () => {
      const script = document.querySelector('script[src="https://app.cal.com/embed/embed.js"]');
      if (script) {
        script.remove();
      }
    };
  }, []);

  return (
    <div className="relative min-h-[600px]">
      {/* Loading state */}
      <div className="absolute inset-0 flex items-center justify-center bg-limestone-light/50 z-10 pointer-events-none opacity-100 transition-opacity duration-500" id="cal-loading">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-fire-orange animate-spin mx-auto mb-3" />
          <p className="font-inter text-sm text-earth-stone">Cargando calendario...</p>
        </div>
      </div>

      {/* Contenedor de Cal.com */}
      <div 
        ref={containerRef}
        className="w-full rounded-xl overflow-hidden"
        style={{ minHeight: '600px' }}
      />

      {/* Estilos para Cal.com embed */}
      <style jsx global>{`
        /* Ocultar loading cuando Cal.com carga */
        .cal-embed-loaded ~ #cal-loading {
          opacity: 0;
          pointer-events: none;
        }

        /* Estilos para el iframe de Cal.com */
        .cal-embed iframe {
          border: none !important;
          border-radius: 12px !important;
          width: 100% !important;
          min-height: 600px !important;
        }

        /* Ajustes de tema para Cal.com */
        .cal-embed {
          font-family: 'Inter', sans-serif !important;
        }

        /* Ocultar elementos no deseados de Cal.com */
        .cal-embed .powered-by-cal {
          display: none !important;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .cal-embed iframe {
            min-height: 700px !important;
          }
        }
      `}</style>

      {/* Script para detectar cuando Cal.com carga */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              const observer = new MutationObserver(function(mutations) {
                mutations.forEach(function(mutation) {
                  if (mutation.addedNodes.length) {
                    const iframe = document.querySelector('.cal-embed iframe');
                    if (iframe) {
                      const container = iframe.closest('.cal-embed');
                      if (container) {
                        container.classList.add('cal-embed-loaded');
                        const loading = document.getElementById('cal-loading');
                        if (loading) {
                          loading.style.opacity = '0';
                          setTimeout(() => {
                            loading.style.display = 'none';
                          }, 500);
                        }
                      }
                      observer.disconnect();
                    }
                  }
                });
              });

              const target = document.querySelector('[data-cal-embed]') || document.body;
              observer.observe(target, { childList: true, subtree: true });

              // Timeout fallback
              setTimeout(function() {
                const loading = document.getElementById('cal-loading');
                if (loading && loading.style.display !== 'none') {
                  loading.style.opacity = '0';
                  setTimeout(() => {
                    loading.style.display = 'none';
                  }, 500);
                }
              }, 10000);
            })();
          `,
        }}
      />
    </div>
  );
}