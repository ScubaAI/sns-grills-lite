import type { Metadata, Viewport } from 'next';
import { Oswald, Inter, Playfair_Display } from 'next/font/google';
import { Providers } from './providers';
import { VirtualAssistant } from '@/components/shared/VirtualAssistant';
import { VirtualAssistantButton } from '@/components/shared/VirtualAssistantButton';
import './globals.css';

// ============================================
// 🎨 TIPOGRAFÍA - Next.js Font Optimization
// ============================================

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  fallback: ['Impact', 'Arial Black', 'sans-serif'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro', 'sans-serif'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

// ============================================
// 📊 METADATA - SEO Base
// ============================================

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://snsgrillsmerida.com'),
  title: {
    default: 'SnS Grills Mérida | Distribuidor Oficial de Parrillas Artesanales',
    template: '%s | SnS Grills Mérida',
  },
  description:
    'Distribuidor oficial de parrillas Slow \'N Sear en Mérida, Yucatán. Arquitectos del fuego: Kamados, Offset, accesorios y carbón premium. Asesoría personalizada y demostraciones en vivo.',
  keywords: [
    'parrillas mérida',
    'slow n sear yucatán',
    'kamado mérida',
    'parrilla offset',
    'asador yucateco',
    'distribuidor sns grills',
    'parrilla carbón mérida',
    'bbq yucatán',
    'parrilla premium',
    'grillmaster mérida',
  ],
  authors: [{ name: 'SnS Grills Mérida', url: 'https://snsgrillsmerida.com' }],
  creator: 'SnS Grills Mérida',
  publisher: 'SnS Grills Mérida',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  applicationName: 'SnS Grills Mérida',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'SnS Grills',
  },
  category: 'shopping',
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://snsgrillsmerida.com',
    siteName: 'SnS Grills Mérida',
    title: 'SnS Grills Mérida | Arquitectos del Fuego',
    description:
      'Distribuidor oficial de parrillas Slow \'N Sear en Mérida. Kamados, Offset y accesorios premium para los grillmasters yucatecos.',
    images: [
      {
        url: '/images/og/default.jpg',
        width: 1200,
        height: 630,
        alt: 'SnS Grills Mérida - Parrillas Artesanales',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SnS Grills Mérida | Arquitectos del Fuego',
    description:
      'Distribuidor oficial de parrillas Slow \'N Sear en Mérida. Kamados, Offset y accesorios premium.',
    images: ['/images/og/default.jpg'],
    creator: '@snsgrillsmerida',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://snsgrillsmerida.com',
    languages: {
      'es-MX': 'https://snsgrillsmerida.com',
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: ['/favicon.ico'],
  },
  manifest: '/manifest.json',
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

// ============================================
// 📱 VIEWPORT - Configuración responsive
// ============================================

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F0E8' },
    { media: '(prefers-color-scheme: dark)', color: '#1A1A1A' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
};

// ============================================
// 🎬 ANTI-FOUC SCRIPT - Sincroniza tema antes del render
// ============================================

const themeScript = `
  (function() {
    try {
      const stored = localStorage.getItem('sns-theme');
      const system = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const theme = stored || (system ? 'dark' : 'light');
      
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      document.documentElement.style.colorScheme = theme;
    } catch (e) {
      console.error('Error initializing theme:', e);
    }
  })();
`;

// ============================================
// 🏗️ LAYOUT COMPONENT
// ============================================

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-MX"
      suppressHydrationWarning
      className={`${oswald.variable} ${inter.variable} ${playfair.variable}`}
    >
      <head>
        {/* Anti-FOUC: aplica tema antes del primer paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        
        {/* Preconnect para Google Fonts (redundante con next/font pero útil como fallback) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS Prefetch para servicios externos */}
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://btcpay.snsgrillsmerida.com" />
      </head>
      
      <body
        className={`
          ${oswald.className}
          ${inter.className}
          ${playfair.className}
          font-inter
          bg-limestone-light
          text-charcoal-light
          antialiased
          min-h-screen
          overflow-x-hidden
        `}
        style={{
          fontFamily: 'var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif',
        }}
      >
        <Providers>
          {/* Skip to content - Accesibilidad */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-fire-orange focus:text-white focus:rounded-lg focus:outline-none"
          >
            Saltar al contenido principal
          </a>
          
          {/* Contenido principal */}
          <main id="main-content" className="relative">
            {children}
          </main>

          {/* Sir-Loin AI Assistant */}
          <VirtualAssistant />
          <VirtualAssistantButton />
        </Providers>
      </body>
    </html>
  );
}