'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface FilterBarProps {
  categories: Category[];
}

const sortOptions = [
  { value: 'featured', label: 'Destacados' },
  { value: 'price-asc', label: 'Precio: Menor a Mayor' },
  { value: 'price-desc', label: 'Precio: Mayor a Menor' },
  { value: 'name-asc', label: 'Nombre: A-Z' },
];

export function FilterBar({ categories }: FilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const currentCategory = searchParams.get('category') || 'all';
  const currentSort = searchParams.get('sort') || 'featured';

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value === 'all' || value === 'featured') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    
    router.push(`/catalogo?${params.toString()}`, { scroll: false });
  };

  const clearFilters = () => {
    router.push('/catalogo', { scroll: false });
  };

  const hasActiveFilters = currentCategory !== 'all' || currentSort !== 'featured';

  return (
    <div className="mb-8 md:mb-12">
      {/* ============================================
          DESKTOP: Barra superior completa
          ============================================ */}
      <div className="hidden md:flex items-center justify-between gap-6 pb-4 border-b border-limestone-dark/20">
        {/* Categorías */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => updateFilter('category', 'all')}
            className={cn(
              'px-4 py-2 rounded-full font-oswald text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300',
              currentCategory === 'all'
                ? 'bg-fire-orange text-white shadow-lg shadow-fire-orange/30'
                : 'bg-limestone-medium text-earth-brown hover:bg-earth-sand hover:text-charcoal-dark'
            )}
          >
            Todos
          </button>
          
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => updateFilter('category', cat.slug)}
              className={cn(
                'px-4 py-2 rounded-full font-oswald text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300',
                currentCategory === cat.slug
                  ? 'bg-fire-orange text-white shadow-lg shadow-fire-orange/30'
                  : 'bg-limestone-medium text-earth-brown hover:bg-earth-sand hover:text-charcoal-dark'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Ordenamiento y Filtros activos */}
        <div className="flex items-center gap-4">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-fire-red/10 text-fire-red hover:bg-fire-red hover:text-white transition-all duration-300 font-oswald text-xs font-semibold uppercase tracking-wider"
            >
              <X size={14} />
              Limpiar
            </button>
          )}
          
          <select
            value={currentSort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="px-4 py-2 rounded-xl bg-limestone-medium border border-limestone-dark/20 font-oswald text-sm font-semibold text-earth-brown uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-fire-orange cursor-pointer hover:bg-earth-sand transition-colors"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ============================================
          MÓVIL: Scroll horizontal + Botón de filtros
          ============================================ */}
      <div className="md:hidden space-y-4">
        {/* Categorías scrollables */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2 -mx-6 px-6">
          <button
            onClick={() => updateFilter('category', 'all')}
            className={cn(
              'px-4 py-2 rounded-full font-oswald text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300 border-2',
              currentCategory === 'all'
                ? 'bg-fire-orange text-white border-fire-orange shadow-md shadow-fire-orange/30'
                : 'bg-transparent text-earth-brown border-limestone-dark/40'
            )}
          >
            Todos
          </button>
          
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => updateFilter('category', cat.slug)}
              className={cn(
                'px-4 py-2 rounded-full font-oswald text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300 border-2',
                currentCategory === cat.slug
                  ? 'bg-fire-orange text-white border-fire-orange shadow-md shadow-fire-orange/30'
                  : 'bg-transparent text-earth-brown border-limestone-dark/40'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Barra de acciones móvil */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-limestone-medium border border-limestone-dark/20 font-oswald text-xs font-semibold text-earth-brown uppercase tracking-wider"
          >
            <SlidersHorizontal size={14} />
            Más Filtros
          </button>

          <select
            value={currentSort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-limestone-medium border border-limestone-dark/20 font-oswald text-xs font-semibold text-earth-brown uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-fire-orange"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="p-2.5 rounded-xl bg-fire-red/10 text-fire-red"
              aria-label="Limpiar filtros"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}