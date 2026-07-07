'use client';

import { Flame, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface EmptyStateProps {
  title?: string;
  description?: string;
  onClearFilters?: () => void;
}

export function EmptyState({
  title = 'No encontramos parrillas con esos filtros',
  description = 'Intenta cambiar la categoría o limpiar los filtros para ver más opciones.',
  onClearFilters,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {/* Icono animado */}
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full bg-limestone-medium flex items-center justify-center">
          <SearchX size={40} className="text-earth-stone" />
        </div>
        <Flame 
          size={24} 
          className="absolute -top-2 -right-2 text-fire-orange animate-flame-flicker" 
          strokeWidth={1.5}
        />
      </div>

      {/* Texto */}
      <h3 className="font-oswald text-2xl md:text-3xl font-bold text-charcoal-dark mb-3">
        {title}
      </h3>
      <p className="font-inter text-earth-stone max-w-md mb-8">
        {description}
      </p>

      {/* Acción */}
      {onClearFilters && (
        <Button variant="primary" size="lg" onClick={onClearFilters}>
          Ver todos los productos
        </Button>
      )}
    </div>
  );
}