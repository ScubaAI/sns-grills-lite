import type { Metadata } from 'next';
import { FlameReveal, StoneReveal } from '@/components/animations';
import { FilterBar } from '@/components/shop/FilterBar';
import { ProductCard } from '@/components/shop/ProductCard';
import { EmptyState } from '@/components/shop/EmptyState';
import { categories } from '@/data/categories.json';
import { featuredProducts } from '@/data/products.json';
import { Flame } from 'lucide-react';

// ============================================
// 📊 METADATA
// ============================================

export const metadata: Metadata = {
  title: 'Catálogo de Parrillas | SnS Grills Mérida',
  description:
    'Explora nuestra selección de parrillas artesanales Slow \'N Sear. Kamados cerámicos, offset smokers, accesorios y carbón premium. Aparta con Bitcoin.',
  openGraph: {
    title: 'Catálogo de Parrillas | SnS Grills Mérida',
    description: 'Kamados, Offset y accesorios premium para los grillmasters yucatecos.',
    url: '/catalogo',
  },
};

// ============================================
// 🎯 TIPOS
// ============================================

interface CatalogoPageProps {
  searchParams: Promise<{
    category?: string;
    sort?: string;
    q?: string;
  }>;
}

// ============================================
// 🏗️ COMPONENTE PRINCIPAL
// ============================================

export default async function CatalogoPage({ searchParams }: CatalogoPageProps) {
  // En Next.js 15, searchParams es una Promise
  const params = await searchParams;
  const currentCategory = params.category || 'all';
  const currentSort = params.sort || 'featured';

  // ============================================
  // 🔄 LÓGICA DE FILTRADO Y ORDENAMIENTO
  // (Actualmente con JSON, listo para migrar a GROQ en Fase 2.5)
  // ============================================
  
  let filteredProducts = [...featuredProducts];

  // Filtrar por categoría
  if (currentCategory && currentCategory !== 'all') {
    // Normalizar slug (ej: "accesorios" -> "accesorio")
    const normalizedCategory = currentCategory.endsWith('s') 
      ? currentCategory.slice(0, -1) 
      : currentCategory;
      
    filteredProducts = filteredProducts.filter(
      (p) => p.category.toLowerCase().includes(normalizedCategory) || 
             p.category.toLowerCase() === normalizedCategory
    );
  }

  // Ordenar
  switch (currentSort) {
    case 'price-asc':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      filteredProducts.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
      break;
  }

  return (
    <div className="space-y-8">
      {/* ============================================
          HEADER DE SECCIÓN
          ============================================ */}
      <div className="relative py-12 md:py-16 text-center overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal-dark via-charcoal-light to-charcoal-dark">
        {/* Efectos de fondo */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-fire-orange rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-fire-red rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 container-sns">
          <FlameReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fire-orange/20 text-fire-orange mb-6 border border-fire-orange/30">
              <Flame size={16} />
              <span className="font-oswald text-xs font-bold uppercase tracking-widest">
                La Armería del Fuego
              </span>
            </div>
          </FlameReveal>

          <FlameReveal>
            <h1 className="font-oswald text-4xl md:text-5xl lg:text-6xl font-bold text-limestone-light mb-4 leading-tight">
              Elige tu <span className="text-gradient-fire">Arma</span>
            </h1>
          </FlameReveal>

          <FlameReveal>
            <p className="font-inter text-lg text-limestone-medium max-w-2xl mx-auto">
              Parrillas artesanales, accesorios premium y todo lo que necesitas para dominar el fuego.
              <br className="hidden md:block" />
              <span className="text-fire-yellow font-medium">Aparta con Bitcoin y recibe 5% de descuento.</span>
            </p>
          </FlameReveal>
        </div>
      </div>

      {/* ============================================
          FILTROS
          ============================================ */}
      <FilterBar categories={categories} />

      {/* ============================================
          GRID DE PRODUCTOS
          ============================================ */}
      <div className="min-h-[600px]">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product, index) => (
              <StoneReveal key={product.id} delay={index * 0.05} disableOnMobile={false}>
                <ProductCard
                  id={product.id}
                  name={product.name}
                  slug={product.slug}
                  price={product.price}
                  currency={product.currency}
                  image={product.image}
                  category={product.category}
                  isFeatured={product.isFeatured}
                  rating={product.rating}
                  badge={product.badge}
                />
              </StoneReveal>
            ))}
          </div>
        ) : (
          <EmptyState 
            onClearFilters={() => {
              // Esto se maneja en el cliente, pero podemos pasar un href
            }} 
          />
        )}
      </div>

      {/* ============================================
          FOOTER DEL CATÁLOGO (CTA)
          ============================================ */}
      {filteredProducts.length > 0 && (
        <div className="mt-16 py-12 text-center border-t border-limestone-dark/20">
          <p className="font-inter text-earth-stone mb-4">
            ¿No encuentras lo que buscas? Te ayudamos a elegir la parrilla perfecta.
          </p>
          <a
            href="https://wa.me/5219991234567?text=Hola,%20necesito%20ayuda%20para%20elegir%20mi%20parrilla"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-success text-white font-oswald font-semibold text-sm uppercase tracking-wider hover:bg-success/90 transition-colors shadow-lg shadow-success/30"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Asesoría Personalizada
          </a>
        </div>
      )}
    </div>
  );
}