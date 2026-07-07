import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { AdminMobileHeader } from '@/components/layout/AdminMobileHeader';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-limestone-medium">
      {/* Sidebar (solo desktop) */}
      <AdminSidebar />
      
      {/* Header Móvil (solo móvil) */}
      <AdminMobileHeader />
      
      {/* Área de contenido principal */}
      <main className="lg:pl-64 pt-28 lg:pt-0 min-h-screen">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}