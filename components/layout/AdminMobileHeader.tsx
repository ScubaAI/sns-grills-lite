'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, Menu, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const mobileNavItems = [
  { name: 'Dashboard', href: '/admin/dashboard' },
  { name: 'Leads', href: '/admin/leads' },
  { name: 'Ajustes', href: '/admin/configuracion' },
];

export function AdminMobileHeader() {
  const pathname = usePathname();

  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-charcoal-dark border-b border-charcoal-light/20">
      <div className="flex items-center justify-between px-4 h-16">
        {/* Logo */}
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <Flame className="w-6 h-6 text-fire-orange" strokeWidth={1.5} />
          <span className="font-oswald text-lg font-bold text-limestone-light">
            SnS Admin
          </span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="p-2 rounded-lg text-limestone-medium hover:bg-charcoal-light hover:text-limestone-light transition-colors"
            aria-label="Ver sitio público"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
          
          <button
            className="p-2 rounded-lg text-limestone-medium hover:bg-charcoal-light hover:text-limestone-light transition-colors"
            aria-label="Menú"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Nav Tabs */}
      <div className="flex border-t border-charcoal-light/20 overflow-x-auto scrollbar-hide">
        {mobileNavItems.map((item) => {
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex-1 min-w-max px-4 py-3 font-oswald text-xs font-medium uppercase tracking-wider transition-all duration-300 border-b-2',
                isActive
                  ? 'text-fire-orange border-fire-orange bg-fire-orange/5'
                  : 'text-limestone-medium border-transparent hover:text-limestone-light'
              )}
            >
              {item.name}
            </Link>
          );
        })}
      </div>
    </header>
  );
}