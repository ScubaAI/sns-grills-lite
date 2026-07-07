import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Página no encontrada',
  description: 'La página que buscas no existe o ha sido movida.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-limestone-light px-6">
      <div className="max-w-2xl text-center">
        {/* Ícono de llama animado */}
        <div className="mb-8 flex justify-center">
          <svg
            className="w-24 h-24 animate-flame-flicker"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="flameGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#DC2F02" />
                <stop offset="50%" stopColor="#E85D04" />
                <stop offset="100%" stopColor="#FFBA08" />
              </linearGradient>
            </defs>
            <path
              d="M50 10 C30 30, 20 50, 30 70 C35 80, 45 85, 50 85 C55 85, 65 80, 70 70 C80 50, 70 30, 50 10 Z"
              fill="url(#flameGradient)"
            />
          </svg>
        </div>

        {/* Código de error */}
        <p className="font-oswald text-fire-orange text-8xl md:text-9xl font-bold mb-4 drop-shadow-lg">
          404
        </p>

        {/* Mensaje */}
        <h1 className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark mb-4">
          El fuego se apagó aquí
        </h1>
        
        <p className="font-inter text-lg text-earth-stone mb-8 max-w-md mx-auto">
          La página que buscas no existe o ha sido movida a otra ubicación. 
          Vuelve al inicio y descubre nuestras parrillas artesanales.
        </p>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-fire-orange to-fire-red text-white font-oswald font-semibold text-sm uppercase tracking-wider shadow-lg shadow-fire-orange/30 hover:shadow-xl hover:shadow-fire-orange/50 hover:-translate-y-1 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Volver al Inicio
          </Link>
          
          <Link
            href="/catalogo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white border-2 border-limestone-dark text-earth-brown font-oswald font-semibold text-sm uppercase tracking-wider hover:border-fire-orange hover:text-fire-orange hover:-translate-y-1 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Ver Catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}