'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Flame, Search, ShoppingCart, User } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useCartContext } from '@/components/shop/CartProvider';

const shopNavigation = [
  { name: 'Catálogo', href: '/catalogo' },
  { name: 'Kamados', href: '/catalogo?category=kamado' },
  { name: 'Offset', href: '/catalogo?category=offset' },
  { name: 'Accesorios', href: '/catalogo?category=accesorio' },
  { name: 'Carbón', href: '/catalogo?category=carbon' },
];

export function HeaderShop() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { itemCount, setIsOpen: setIsCartOpen } = useCartContext();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-limestone-light/95 dark:bg-charcoal-dark/95 backdrop-blur-xl shadow-md shadow-earth-brown/10'
          : 'bg-transparent'
      )}
    >
      <div className="container-sns">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Flame 
                className="w-10 h-10 text-fire-orange group-hover:animate-flame-flicker transition-all duration-300" 
                strokeWidth={1.5}
              />
              <div className="absolute inset-0 bg-fire-orange/20 blur-xl group-hover:bg-fire-orange/40 transition-all duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-oswald text-2xl font-bold text-charcoal-dark dark:text-limestone-light leading-none">
                SnS Grills
              </span>
              <span className="font-inter text-xs text-earth-stone dark:text-earth-dark leading-none mt-1">
                Mérida
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {shopNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-oswald text-sm font-medium text-earth-brown dark:text-limestone-medium hover:text-fire-orange dark:hover:text-fire-orange transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-fire-orange group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 rounded-lg text-earth-brown dark:text-limestone-light hover:bg-limestone-medium dark:hover:bg-charcoal-light transition-colors"
              aria-label="Buscar"
            >
              <Search size={20} />
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-lg text-earth-brown dark:text-limestone-light hover:bg-limestone-medium dark:hover:bg-charcoal-light transition-colors"
              aria-label="Carrito"
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-fire-orange text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            {/* User */}
            <Link
              href="/admin"
              className="hidden md:flex p-2 rounded-lg text-earth-brown dark:text-limestone-light hover:bg-limestone-medium dark:hover:bg-charcoal-light transition-colors"
              aria-label="Mi cuenta"
            >
              <User size={20} />
            </Link>

            {/* CTA */}
            <Button variant="primary" size="default" asChild className="hidden md:flex">
              <Link href="/asesoria">
                Agendar Demo
              </Link>
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-earth-brown dark:text-limestone-light hover:bg-limestone-medium dark:hover:bg-charcoal-light transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="pb-4"
            >
              <Input
                placeholder="Buscar parrillas, accesorios, carbón..."
                leftIcon={<Search size={20} />}
                size="lg"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-limestone-light dark:bg-charcoal-dark border-t border-limestone-dark/20 dark:border-charcoal-light/20 overflow-hidden"
          >
            <nav className="container-sns py-6 flex flex-col gap-4">
              {shopNavigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-oswald text-lg font-medium text-earth-brown dark:text-limestone-light hover:text-fire-orange dark:hover:text-fire-orange transition-colors py-2"
                >
                  {item.name}
                </Link>
              ))}
              <Button variant="primary" size="lg" asChild className="mt-4">
                <Link href="/asesoria">
                  Agendar Demo
                </Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}