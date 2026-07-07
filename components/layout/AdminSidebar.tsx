'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Settings, Flame, ExternalLink, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

// ============================================
// 🧭 NAVEGACIÓN ADMIN
// ============================================

const navItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Leads', href: '/admin/leads', icon: Users },
  { name: 'Configuración', href: '/admin/configuracion', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden lg:flex h-screen w-64 bg-charcoal-dark border-r border-charcoal-light/20 flex-col">
      {/* Logo Area */}
      <div className="p-6 border-b border-charcoal-light/20">
        <Link href="/admin/dashboard" className="flex items-center gap-3 group">
          <div className="relative">
            <Flame 
              className="w-8 h-8 text-fire-orange group-hover:animate-flame-flicker transition-all duration-300" 
              strokeWidth={1.5}
            />
            <div className="absolute inset-0 bg-fire-orange/20 blur-xl group-hover:bg-fire-orange/40 transition-all duration-300" />
          </div>
          <div>
            <h2 className="font-oswald text-xl font-bold text-limestone-light leading-none">
              SnS Admin
            </h2>
            <p className="font-inter text-xs text-limestone-dark leading-none mt-1">
              Panel de Control
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <p className="px-4 py-2 font-oswald text-[10px] font-semibold text-limestone-dark uppercase tracking-widest">
          Gestión
        </p>
        
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl font-oswald text-sm font-medium transition-all duration-300',
                isActive
                  ? 'bg-fire-orange/10 text-fire-orange border border-fire-orange/20 shadow-lg shadow-fire-orange/5'
                  : 'text-limestone-medium hover:bg-charcoal-light hover:text-limestone-light border border-transparent'
              )}
            >
              <Icon size={20} className={cn(isActive && 'animate-flame-rise')} />
              {item.name}
              
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-fire-orange animate-pulse-slow" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t border-charcoal-light/20 space-y-2">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-xl font-oswald text-sm font-medium text-limestone-medium hover:bg-charcoal-light hover:text-limestone-light transition-all duration-300"
        >
          <ExternalLink size={20} />
          Ver Sitio Público
        </Link>
        
        <button
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-oswald text-sm font-medium text-error/80 hover:bg-error/10 hover:text-error transition-all duration-300"
        >
          <LogOut size={20} />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}