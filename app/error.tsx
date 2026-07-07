'use client';

import Link from 'next/link';
import { useEffect } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Registrar error en servicio de monitoreo (Sentry, LogRocket, etc.)
    console.error('Error capturado por Error Boundary:', error);
    
    // Ejemplo con Sentry:
    // Sentry.captureException(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-limestone-light px-6">
      <div className="max-w-2xl text-center">
        {/* Ícono de error */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-fire-red/10 flex items-center justify-center animate-pulse-slow">
              <svg
                className="w-12 h-12 text-fire-red"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Mensaje */}
        <h1 className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark mb-4">
          Algo salió mal
        </h1>
        
        <p className="font-inter text-lg text-earth-stone mb-8 max-w-md mx-auto">
          Hubo un problema al cargar esta página. Nuestro equipo ya está trabajando en ello. 
          Puedes intentar nuevamente o volver al inicio.
        </p>

        {/* Digest del error (solo en desarrollo) */}
        {process.env.NODE_ENV === 'development' && error.digest && (
          <p className="font-mono text-xs text-earth-stone/60 mb-6">
            Error ID: {error.digest}
          </p>
        )}

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-fire-orange to-fire-red text-white font-oswald font-semibold text-sm uppercase tracking-wider shadow-lg shadow-fire-orange/30 hover:shadow-xl hover:shadow-fire-orange/50 hover:-translate-y-1 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Intentar Nuevamente
          </button>
          
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white border-2 border-limestone-dark text-earth-brown font-oswald font-semibold text-sm uppercase tracking-wider hover:border-fire-orange hover:text-fire-orange hover:-translate-y-1 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
}