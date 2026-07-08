import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FlameReveal, StoneReveal } from '@/components/animations';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Flame, Shield, Truck, Clock } from 'lucide-react';

// ============================================
//  IMPORTS DE SANITY
// ============================================
import { getProductBySlug } from '@/sanity/lib/queries';
import { urlFor } from '@/sanity/lib/image';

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

  return {
    title: `Cotizar ${product.name} | SnS Grills Mérida`,
    description: `Solicita una cotización personalizada para ${product.name}. Te contactaremos en menos de 24 horas con una propuesta a tu medida.`,
    openGraph: {
      title: `Cotizar ${product.name}`,
      description: product.description,
      url: `/cotizar/${slug}`,
    },
  };
}

// ============================================
// 🏗️ COMPONENTE PRINCIPAL (SSR)
// ============================================
export default async function QuotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 1. Fetch del producto desde Sanity (SSR en cada request)
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // 2. Mapeo de datos para el formulario
  const formProductData = {
    name: product.name,
    slug: product.slug.current,
  };

  // 3. Mapeo de datos para la UI (Tarjeta de producto lateral)
  const uiProductData = {
    name: product.name,
    price: product.price,
    currency: product.currency,
    badge: product.isFeatured ? 'Destacado' : undefined,
    image: product.images?.[0]
      ? urlFor(product.images[0]).width(600).auto('format').url()
      : null,
  };

  return (
    <div className="min-h-screen bg-limestone-light pb-20">
      <div className="container-sns py-8 md:py-16">
        
        {/* ============================================
            BREADCRUMBS
            ============================================ */}
        <nav className="flex items-center gap-2 text-sm font-inter text-earth-stone mb-8 flex-wrap">
          <a href="/" className="hover:text-fire-orange transition-colors">Inicio</a>
          <span className="text-limestone-dark">/</span>
          <a href="/catalogo" className="hover:text-fire-orange transition-colors">Catálogo</a>
          <span className="text-limestone-dark">/</span>
          <a href={`/catalogo/${product.slug.current}`} className="hover:text-fire-orange transition-colors">
            {product.name}
          </a>
          <span className="text-limestone-dark">/</span>
          <span className="text-charcoal-dark font-medium">Cotizar</span>
        </nav>

        {/* ============================================
            HEADER DE PÁGINA
            ============================================ */}
        <FlameReveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fire-orange/10 text-fire-orange mb-4 border border-fire-orange/20">
              <Flame size={16} />
              <span className="font-oswald text-xs font-bold uppercase tracking-widest">
                Cotización Personalizada
              </span>
            </div>
            <h1 className="font-oswald text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-dark mb-4 leading-tight">
              Solicita tu <span className="text-gradient-fire">Cotización</span>
            </h1>
            <p className="font-inter text-lg text-earth-stone max-w-2xl mx-auto">
              Completa el formulario y te contactaremos en menos de 24 horas con una propuesta personalizada para tu espacio.
            </p>
          </div>
        </FlameReveal>

        {/* ============================================
            GRID PRINCIPAL (2 Columnas)
            ============================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Columna Izquierda: Formulario (2/3) */}
          <div className="lg:col-span-2">
            <StoneReveal>
              <Card variant="default" padding="lg">
                <CardContent className="p-6 md:p-10">
                  <QuoteForm 
                    productName={formProductData.name} 
                    productSlug={formProductData.slug} 
                  />
                </CardContent>
              </Card>
            </StoneReveal>
          </div>

          {/* Columna Derecha: Info del Producto y Beneficios (1/3) */}
          <div className="space-y-6">
            
            {/* Tarjeta del Producto */}
            <FlameReveal delay={0.2}>
              <Card variant="featured" padding="lg">
                <CardContent className="p-6">
                  <p className="font-oswald text-xs font-semibold text-fire-orange uppercase tracking-wider mb-2">
                    Producto a Cotizar
                  </p>
                  <h2 className="font-oswald text-2xl font-bold text-charcoal-dark mb-4 leading-tight">
                    {uiProductData.name}
                  </h2>
                  
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-oswald text-3xl font-bold text-fire-red">
                      ${uiProductData.price.toLocaleString()}
                    </span>
                    <span className="font-inter text-sm text-earth-stone">
                      {uiProductData.currency}
                    </span>
                  </div>

                  {uiProductData.badge && (
                    <Badge variant="featured" size="sm">
                      {uiProductData.badge}
                    </Badge>
                  )}

                  {/* Imagen del producto (si existe) */}
                  {uiProductData.image && (
                    <div className="mt-6 aspect-square rounded-xl overflow-hidden bg-limestone-medium">
                      <img 
                        src={uiProductData.image} 
                        alt={uiProductData.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </FlameReveal>

            {/* Beneficios de Cotizar */}
            <FlameReveal delay={0.3}>
              <Card variant="default" padding="lg">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-oswald text-lg font-bold text-charcoal-dark mb-4">
                    ¿Por qué cotizar con nosotros?
                  </h3>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-fire-orange/10 text-fire-orange flex-shrink-0">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="font-oswald text-sm font-bold text-charcoal-dark">
                        Respuesta en 24h
                      </p>
                      <p className="font-inter text-xs text-earth-stone">
                        Te contactamos rápidamente
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-fire-orange/10 text-fire-orange flex-shrink-0">
                      <Shield size={20} />
                    </div>
                    <div>
                      <p className="font-oswald text-sm font-bold text-charcoal-dark">
                        Asesoría Personalizada
                      </p>
                      <p className="font-inter text-xs text-earth-stone">
                        Te ayudamos a elegir
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-fire-orange/10 text-fire-orange flex-shrink-0">
                      <Truck size={20} />
                    </div>
                    <div>
                      <p className="font-oswald text-sm font-bold text-charcoal-dark">
                        Envío Península
                      </p>
                      <p className="font-inter text-xs text-earth-stone">
                        Cotizamos tu envío
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FlameReveal>

            {/* CTA Alternativo: WhatsApp */}
            <FlameReveal delay={0.4}>
              <Card variant="default" padding="lg" className="bg-success/5 border-success/20">
                <CardContent className="p-6 text-center">
                  <p className="font-oswald text-sm font-bold text-success uppercase tracking-wider mb-2">
                    ¿Prefieres WhatsApp?
                  </p>
                  <p className="font-inter text-xs text-earth-stone mb-4">
                    Escríbenos directamente
                  </p>
                  <a
                    href={`https://wa.me/5219991234567?text=Hola,%20me%20interesa%20cotizar%20la%20${encodeURIComponent(uiProductData.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-success text-white font-oswald font-semibold text-sm uppercase tracking-wider hover:bg-success/90 transition-colors shadow-lg shadow-success/30"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    Enviar WhatsApp
                  </a>
                </CardContent>
              </Card>
            </FlameReveal>
          </div>
        </div>
      </div>
    </div>
  );
}