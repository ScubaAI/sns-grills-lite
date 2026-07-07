import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';
import { StickyBottomNav } from '@/components/layout/StickyBottomNav';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className="pt-20 lg:pt-0">
        {children}
      </div>
      <Footer />
      <WhatsAppFloat />
      <StickyBottomNav />
    </>
  );
}