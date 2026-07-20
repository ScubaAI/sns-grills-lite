import { HeaderShop } from '@/components/layout/HeaderShop';
import { Footer } from '@/components/layout/Footer';
import { StickyBottomNav } from '@/components/layout/StickyBottomNav';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';
import { CartProvider } from '@/components/shop/CartProvider';
import { CartDrawer } from '@/components/shop/CartDrawer';

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <>
        <HeaderShop />
        
        <div className="min-h-screen pt-20 lg:pt-24 pb-24 lg:pb-0 bg-limestone-light transition-colors duration-500">
          <main className="container-sns py-8 md:py-12">
            {children}
          </main>
        </div>

        <Footer />
        <WhatsAppFloat />
        <StickyBottomNav />
        <CartDrawer />
      </>
    </CartProvider>
  );
}