'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, Calendar, User } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const navItems = [
  { name: 'Inicio', href: '/', icon: Home },
  { name: 'Catálogo', href: '/catalogo', icon: ShoppingBag },
  { name: 'Asesoría', href: '/asesoria', icon: Calendar },
  { name: 'Cuenta', href: '/admin', icon: User },
];

export function StickyBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-limestone-light/95 dark:bg-charcoal-dark/95 backdrop-blur-xl border-t border-limestone-dark/20 dark:border-charcoal-light/20 shadow-lg">
      <div className="grid grid-cols-4 gap-1 px-2 py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300',
                isActive
                  ? 'bg-fire-orange/10 dark:bg-fire-orange/20 text-fire-orange dark:text-fire-yellow'
                  : 'text-earth-stone dark:text-limestone-medium hover:bg-limestone-medium dark:hover:bg-charcoal-light'
              )}
            >
              <Icon size={20} className={cn(isActive && 'animate-flame-rise')} />
              <span className="font-oswald text-[10px] font-medium uppercase tracking-wider">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}