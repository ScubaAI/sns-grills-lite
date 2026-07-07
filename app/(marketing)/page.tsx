import type { Metadata } from 'next';
import { HeroSection } from '@/components/landing/HeroSection';
import { CategoryRail } from '@/components/landing/CategoryRail';
import { FeaturedProducts } from '@/components/landing/FeaturedProducts';
import { Testimonials } from '@/components/landing/Testimonials';
import { EventsSection } from '@/components/landing/EventsSection';
import { CTASection } from '@/components/landing/CTASection';
import { categories } from '@/data/categories.json';
import { testimonials } from '@/data/testimonials.json';
import { events } from '@/data/events.json';
import { featuredProducts } from '@/data/products.json';

export const metadata: Metadata = {
  title: 'SnS Grills Mérida | Arquitectos del Fuego - Parrillas Artesanales',
  description:
    'Distribuidor oficial de parrillas Slow \'N Sear en Mérida. Kamados cerámicos, offset smokers y accesorios premium para los grillmasters yucatecos. Asesoría personalizada y demostraciones en vivo.',
  keywords: [
    'parrillas mérida',
    'slow n sear yucatán',
    'kamado mérida',
    'parrilla offset',
    'asador yucateco',
    'distribuidor sns grills',
    'bbq yucatán',
    'parrilla premium',
    'grillmaster mérida',
  ],
};

export default function HomePage() {
  return (
    <>
      {/* Hero Cinematográfico */}
      <HeroSection />

      {/* Categorías - Carrusel */}
      <CategoryRail categories={categories} />

      {/* Productos Destacados */}
      <FeaturedProducts products={featuredProducts} />

      {/* Testimonios de Grillmasters */}
      <Testimonials testimonials={testimonials} />

      {/* Eventos y Talleres */}
      <EventsSection events={events} />

      {/* CTA Final */}
      <CTASection />
    </>
  );
}