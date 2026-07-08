import type { Metadata } from 'next';
import { HeroSection } from '@/components/landing/HeroSection';
import { CategoryRail } from '@/components/landing/CategoryRail';
import { FeaturedProducts } from '@/components/landing/FeaturedProducts';
import { Testimonials } from '@/components/landing/Testimonials';
import { EventsSection } from '@/components/landing/EventsSection';
import { CTASection } from '@/components/landing/CTASection';

// ============================================
//  IMPORTS DE SANITY
// ============================================
import {
  getAllCategories,
  getFeaturedProducts,
  getFeaturedTestimonials,
  getFeaturedEvents,
} from '@/sanity/lib/queries';
import { urlFor } from '@/sanity/lib/image';
import type { Category, Product, Testimonial, Event } from '@/sanity/lib/types';

// ============================================
// ⚙️ CONFIGURACIÓN ISR (Revalidación cada 1 hora)
// ============================================
export const revalidate = 3600;

// ============================================
// 📊 METADATA
// ============================================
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
    'parrilla carbón mérida',
    'bbq yucatán',
    'parrilla premium',
    'grillmaster mérida',
  ],
};

// ============================================
// 🏗️ COMPONENTE PRINCIPAL
// ============================================
export default async function HomePage() {
  // 1. Fetch en paralelo de todas las fuentes de datos
  const [categories, featuredProducts, testimonials, events] = await Promise.all([
    getAllCategories(),
    getFeaturedProducts(),
    getFeaturedTestimonials(),
    getFeaturedEvents(),
  ]);

  // 2. Mapeo de Categorías para CategoryRail
  const categoriesForUI: Array<{
    id: string;
    name: string;
    slug: string;
    description: string;
    icon: string;
    productCount: number;
    image: string;
  }> = categories.map((cat) => ({
    id: cat._id,
    name: cat.name,
    slug: cat.slug.current,
    description: cat.description || '',
    icon: cat.icon || 'flame',
    productCount: cat.productCount || 0,
    image: cat.image
      ? urlFor(cat.image).width(400).auto('format').url()
      : '/images/placeholder-category.jpg',
  }));

  // 3. Mapeo de Productos Destacados para FeaturedProducts
  const productsForUI: Array<{
    id: string;
    name: string;
    slug: string;
    price: number;
    currency: string;
    image: string;
    category: string;
    isFeatured: boolean;
    rating: number;
    badge?: string;
  }> = featuredProducts.map((product) => ({
    id: product._id,
    name: product.name,
    slug: product.slug.current,
    price: product.price,
    currency: product.currency,
    image: product.images?.[0]
      ? urlFor(product.images[0]).width(800).auto('format').url()
      : '/images/placeholder-product.jpg',
    category: product.category?.name || 'General',
    isFeatured: product.isFeatured,
    rating: 5, // Sanity no tiene rating, default a 5
    badge: product.isFeatured ? 'Destacado' : undefined,
  }));

  // 4. Mapeo de Testimonios para Testimonials
  const testimonialsForUI: Array<{
    id: string;
    quote: string;
    author: string;
    role: string;
    location: string;
    avatar: string;
    rating: number;
  }> = testimonials.map((testimonial) => ({
    id: testimonial._id,
    quote: testimonial.quote,
    author: testimonial.author?.name || 'Cliente',
    role: 'Grillmaster',
    location: testimonial.location,
    avatar: testimonial.author?.avatar
      ? urlFor(testimonial.author.avatar).width(200).height(200).auto('format').url()
      : '/images/placeholder-avatar.jpg',
    rating: testimonial.rating,
  }));

  // 5. Mapeo de Eventos para EventsSection
  const eventsForUI: Array<{
    id: string;
    title: string;
    slug: string;
    date: string;
    time: string;
    location: string;
    image: string;
    attendees: number;
    maxAttendees: number;
    category: string;
    price: string;
  }> = events.map((event) => {
    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    return {
      id: event._id,
      title: event.title,
      slug: event.slug.current,
      date: formattedDate,
      time: event.time,
      location: event.location,
      image: event.image
        ? urlFor(event.image).width(800).auto('format').url()
        : '/images/placeholder-event.jpg',
      attendees: event.currentAttendees || 0,
      maxAttendees: event.maxAttendees,
      category: event.category === 'taller' ? 'Taller' : 
                event.category === 'cata' ? 'Cata' : 
                event.category === 'masterclass' ? 'Masterclass' : 'Evento',
      price: `${event.price.toLocaleString()} ${event.currency}`,
    };
  });

  return (
    <>
      {/* Hero Cinematográfico */}
      <HeroSection />

      {/* Categorías - Carrusel */}
      {categoriesForUI.length > 0 && (
        <CategoryRail categories={categoriesForUI} />
      )}

      {/* Productos Destacados */}
      {productsForUI.length > 0 && (
        <FeaturedProducts products={productsForUI} />
      )}

      {/* Testimonios de Grillmasters */}
      {testimonialsForUI.length > 0 && (
        <Testimonials testimonials={testimonialsForUI} />
      )}

      {/* Eventos y Talleres */}
      {eventsForUI.length > 0 && (
        <EventsSection events={eventsForUI} />
      )}

      {/* CTA Final */}
      <CTASection />
    </>
  );
}