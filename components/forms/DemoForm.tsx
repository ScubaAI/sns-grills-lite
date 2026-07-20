'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarX, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const CAL_LINK = process.env.NEXT_PUBLIC_CALCOM_EMBED_URL || 'https://cal.com/sns-grills-merida/demostracion';

export function DemoForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInitialized = useRef(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (isInitialized.current) return;

    const container = containerRef.current;
    if (!container) return;

    let scriptElement: HTMLScriptElement | null = null;
    let timeoutId: NodeJS.Timeout;

    const initializeCal = () => {
      if (!container || !(window as any).Cal) return;

      try {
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
          },
        });

        isInitialized.current = true;
        setLoadError(false);
      } catch (error) {
        console.error('Error initializing Cal.com:', error);
        setLoadError(true);
      }
    };

    const loadCalEmbed = () => {
      if (typeof window === 'undefined') return;
      if ((window as any).Cal) {
        initializeCal();
        return;
      }

      scriptElement = document.createElement('script');
      scriptElement.src = 'https://app.cal.com/embed/embed.js';
      scriptElement.async = true;
      
      scriptElement.onload = () => {
        initializeCal();
        timeoutId = setTimeout(() => {
          if (!isInitialized.current) {
            setLoadError(true);
          }
        }, 8000);
      };

      scriptElement.onerror = () => {
        setLoadError(true);
      };

      document.body.appendChild(scriptElement);
    };

    loadCalEmbed();

    return () => {
      clearTimeout(timeoutId);
      if (scriptElement && scriptElement.parentNode) {
        scriptElement.parentNode.removeChild(scriptElement);
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="relative min-h-[600px]">
      {loadError ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <CalendarX size={48} className="text-earth-stone/40 mb-4" />
          <h4 className="font-oswald text-xl font-bold text-charcoal-dark mb-2">
            Calendario no disponible
          </h4>
          <p className="font-inter text-sm text-earth-stone mb-6 max-w-md">
            No pudimos cargar el calendario. Por favor contáctanos directamente y te ayudamos a agendar tu demostración.
          </p>
          <Button
            variant="primary"
            size="lg"
            asChild
          >
            <a
              href="https://wa.me/5219991234567?text=Hola,%20me%20gustaría%20agendar%20una%20demostración%20de%20parrillas"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={20} className="mr-2" />
              Agendar por WhatsApp
            </a>
          </Button>
        </div>
      ) : (
        <>
          <div 
            ref={containerRef}
            className="w-full rounded-xl overflow-hidden"
            style={{ minHeight: '600px' }}
          />

          <style jsx global>{`
            .cal-embed iframe {
              border: none !important;
              border-radius: 12px !important;
              width: 100% !important;
              min-height: 600px !important;
            }
            .cal-embed {
              font-family: 'Inter', sans-serif !important;
            }
            .cal-embed .powered-by-cal {
              display: none !important;
            }
            @media (max-width: 768px) {
              .cal-embed iframe {
                min-height: 700px !important;
              }
            }
          `}</style>
        </>
      )}
    </div>
  );
}
