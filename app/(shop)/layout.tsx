import { HeaderShop } from '@/components/layout/HeaderShop';
import { Footer } from '@/components/layout/Footer';
import { StickyBottomNav } from '@/components/layout/StickyBottomNav';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Header con navegación completa de tienda (búsqueda, carrito, categorías) */}
      <HeaderShop />
      
      {/* Contenedor principal con padding superior para el header fijo */}
      <div className="min-h-screen pt-20 lg:pt-24 pb-24 lg:pb-0 bg-limestone-light transition-colors duration-500">
        {/* Breadcrumbs o título de sección podrían ir aquí en el futuro */}
        <main className="container-sns py-8 md:py-12">
          {children}
        </main>
      </div>

      {/* Footer completo con información de contacto y sponsor */}
      <Footer />
      
      {/* Elementos flotantes y navegación móvil */}
      <WhatsAppFloat />
      <StickyBottomNav />
    </>
  );
}