import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductGallery } from '@/components/shop/ProductGallery';
import { ProductInfo } from '@/components/shop/ProductInfo';
import { ProductDetails } from '@/components/shop/ProductDetails';
import { RelatedProducts } from '@/components/shop/RelatedProducts';
import { featuredProducts } from '@/data/products.json';
import { FlameReveal } from '@/components/animations';

// ============================================
//  TIPOS Y DATOS (Mock para Fase 1, Sanity en Fase 2.5)
// ============================================

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// En Fase 2.5, esto vendrá de Sanity:
// export async function generateStaticParams() {
//   const products = await client.fetch('*[_type == "product"] { slug }');
//   return products.map((p) => ({ slug: p.slug.current }));
// }

export async function generateStaticParams() {
  return featuredProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = featuredProducts.find((p) => p.slug === slug);

  if (!product) return { title: 'Producto no encontrado' };

  return {
    title: `${product.name} | SnS Grills Mérida`,
    description: `Compra ${product.name}. ${product.category} premium con garantía oficial Slow 'N Sear. Aparta con Bitcoin.`,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
      type: 'product',
    },
  };
}

// ============================================
// 🏗️ COMPONENTE PRINCIPAL
// ============================================

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  
  // Buscar producto (en Fase 2.5: await getProductBySlug(slug))
  const product = featuredProducts.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Productos relacionados (misma categoría)
  const relatedProducts = featuredProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-limestone-light pb-20">
      <div className="container-sns py-8 md:py-16">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm font-inter text-earth-stone mb-8">
          <a href="/" className="hover:text-fire-orange transition-colors">Inicio</a>
          <span>/</span>
          <a href="/catalogo" className="hover:text-fire-orange transition-colors">Catálogo</a>
          <span>/</span>
          <a href={`/catalogo?category=${product.category.toLowerCase()}`} className="hover:text-fire-orange transition-colors">
            {product.category}
          </a>
          <span>/</span>
          <span className="text-charcoal-dark font-medium truncate">{product.name}</span>
        </nav>

        {/* ============================================
            SECCIÓN SUPERIOR: GALERÍA + INFO
            ============================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          
          {/* Columna Izquierda: Galería */}
          <FlameReveal>
            <ProductGallery 
              images={[product.image, product.image, product.image]} // Mock: usar array real en Sanity
              productName={product.name}
            />
          </FlameReveal>

          {/* Columna Derecha: Información y Acciones */}
          <FlameReveal delay={0.2}>
            <ProductInfo product={product} />
          </FlameReveal>
        </div>

        {/* ============================================
            SECCIÓN INFERIOR: DETALLES (TABS)
            ============================================ */}
        <FlameReveal delay={0.4}>
          <ProductDetails product={product} />
        </FlameReveal>

        {/* ============================================
            PRODUCTOS RELACIONADOS
            ============================================ */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-16 border-t border-limestone-dark/20">
            <RelatedProducts products={relatedProducts} />
          </div>
        )}
      </div>
    </div>
  );
}