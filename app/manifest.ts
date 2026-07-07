import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://snsgrillsmerida.com';

  return {
    name: 'SnS Grills Mérida - Arquitectos del Fuego',
    short_name: 'SnS Grills',
    description: 'Distribuidor oficial de parrillas Slow \'N Sear en Mérida, Yucatán.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#F5F0E8',
    theme_color: '#E85D04',
    lang: 'es-MX',
    dir: 'ltr',
    categories: ['shopping', 'lifestyle', 'food'],
    icons: [
      {
        src: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        src: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable',
      },
    ],
    shortcuts: [
      {
        name: 'Ver Catálogo',
        short_name: 'Catálogo',
        description: 'Explora nuestras parrillas artesanales',
        url: '/catalogo',
        icons: [{ src: '/images/icons/catalog.png', sizes: '192x192' }],
      },
      {
        name: 'Agendar Asesoría',
        short_name: 'Asesoría',
        description: 'Agenda una demostración personalizada',
        url: '/asesoria',
        icons: [{ src: '/images/icons/asesoria.png', sizes: '192x192' }],
      },
    ],
    screenshots: [
      {
        src: '/images/screenshots/home.png',
        sizes: '1280x720',
        type: 'image/png',
        form_factor: 'wide',
        label: 'Inicio de SnS Grills Mérida',
      },
      {
        src: '/images/screenshots/catalogo.png',
        sizes: '1280x720',
        type: 'image/png',
        form_factor: 'wide',
        label: 'Catálogo de parrillas',
      },
    ],
  };
}