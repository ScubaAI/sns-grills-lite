import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FlameReveal } from '@/components/animations';
import { ProductGallery } from '@/components/shop/ProductGallery';
import { ProductInfo } from '@/components/shop/ProductInfo';
import { ProductDetails } from '@/components/shop/ProductDetails';
import { RelatedProducts } from '@/components/shop/RelatedProducts';
import { Flame } from 'lucide-react';

// ============================================
//  IMPORTS DE SANITY
// ============================================
import {
  getProductBySlug,
  getAllProductSlugs,
  getFeaturedProducts,
} from '@/sanity/lib/queries';
import { urlFor } from '@/sanity/lib/image';
import type { Product } from '@/sanity/lib/types';

// ============================================
// ⚙️ CONFIGURACIÓN ISR (Revalidación bajo demanda vía webhook)
// ============================================
export const revalidate = 3600; // Fallback: 1 hora

// ============================================
// 🎯 GENERATE STATIC PARAMS (SSG para todos los productos)
// ============================================
export async function generateStaticParams() {
  try {
    const slugs = await getAllProductSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch (error) {
    console.error('Error fetching product slugs for SSG:', error);
    return [];
  }
}

// ============================================
// 📊 METADATA DINÁMICA
// ============================================
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Producto no encontrado | SnS Grills Mérida',
    };
  }

  const ogImage = product.images?.[0]
    ? urlFor(product.images[0]).width(1200).height(630).auto('format').url()
    : undefined;

  return {
    title: `${product.name} | SnS Grills Mérida`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : [],
      type: 'product',
      url: `/catalogo/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

// ============================================
// 🏗️ COMPONENTE PRINCIPAL
// ============================================
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 1. Fetch del producto
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // 2. Fetch de productos relacionados (del mismo tipo, excluyendo el actual)
  // Usamos featuredProducts como fallback si no hay relatedProducts en Sanity
  const allFeatured = await getFeaturedProducts();
  const relatedProducts = product.relatedProducts?.length
    ? product.relatedProducts
    : allFeatured.filter((p) => p._id !== product._id).slice(0, 3);

  // 3. Mapeo de imágenes para ProductGallery
  const galleryImages = (product.images || []).map((img) =>
    urlFor(img).width(1200).auto('format').url()
  );

  // 4. Mapeo de especificaciones para ProductDetails
  const specs = (product.specs || []).map((spec) => ({
    label: spec.label,
    value: spec.value,
  }));

  // 5. Mapeo de productos relacionados para UI
  const relatedProductsForUI = relatedProducts.map((p) => ({
    id: p._id,
    name: p.name,
    slug: p.slug.current,
    price: p.price,
    currency: p.currency,
    image: p.images?.[0]
      ? urlFor(p.images[0]).width(800).auto('format').url()
      : '/images/placeholder-product.jpg',
    category: p.category?.name || 'General',
    isFeatured: p.isFeatured,
    rating: 5,
    badge: p.isFeatured ? 'Destacado' : undefined,
  }));

  // 6. Datos para ProductInfo
  const productForInfo = {
    id: product._id,
    name: product.name,
    slug: product.slug.current,
    price: product.price,
    currency: product.currency,
    category: product.category?.name || 'General',
    rating: 5,
    badge: product.isFeatured ? 'Destacado' : undefined,
    description: product.description,
  };

  // 7. Datos para ProductDetails (tabs)
  const productForDetails = {
    description: product.description,
    specs,
  };

  return (
    <div className="min-h-screen bg-limestone-light pb-20">
      <div className="container-sns py-8 md:py-16">
        
        {/* ============================================
            BREADCRUMBS
            ============================================ */}
        <nav className="flex items-center gap-2 text-sm font-inter text-earth-stone mb-8 flex-wrap">
          <a href="/" className="hover:text-fire-orange transition-colors">
            Inicio
          </a>
          <span className="text-limestone-dark">/</span>
          <a href="/catalogo" className="hover:text-fire-orange transition-colors">
            Catálogo
          </a>
          {product.category?.name && (
            <>
              <span className="text-limestone-dark">/</span>
              <a
                href={`/catalogo?category=${product.category.slug.current}`}
                className="hover:text-fire-orange transition-colors"
              >
                {product.category.name}
              </a>
            </>
          )}
          <span className="text-limestone-dark">/</span>
          <span className="text-charcoal-dark font-medium truncate">
            {product.name}
          </span>
        </nav>

        {/* ============================================
            SECCIÓN SUPERIOR: GALERÍA + INFO
            ============================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          
          {/* Columna Izquierda: Galería */}
          <FlameReveal>
            <ProductGallery 
              images={galleryImages}
              productName={product.name}
            />
          </FlameReveal>

          {/* Columna Derecha: Información y Acciones */}
          <FlameReveal delay={0.2}>
            <ProductInfo product={productForInfo} />
          </FlameReveal>
        </div>

        {/* ============================================
            SECCIÓN INFERIOR: DETALLES (TABS)
            ============================================ */}
        <FlameReveal delay={0.4}>
          <ProductDetails product={productForDetails} />
        </FlameReveal>

        {/* ============================================
            PRODUCTOS RELACIONADOS
            ============================================ */}
        {relatedProductsForUI.length > 0 && (
          <div className="mt-20 pt-16 border-t border-limestone-dark/20">
            <RelatedProducts products={relatedProductsForUI} />
          </div>
        )}
      </div>
    </div>
  );
}