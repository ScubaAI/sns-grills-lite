// lib/hooks/useProductFilters.ts
'use client';

import { useCallback, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { create } from 'zustand';

// ============================================
// 🎛️ TIPOS
// ============================================

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'name-asc';

export interface FilterState {
  category: string | null;
  priceMin: number | null;
  priceMax: number | null;
  sort: SortOption;
}

export interface TempFilterState extends FilterState {
  isSheetOpen: boolean;
}

interface FilterStore {
  // Estado temporal (lo que el usuario ve en el sheet antes de aplicar)
  temp: TempFilterState;

  // Acciones del sheet
  openSheet: () => void;
  closeSheet: () => void;
  setTempCategory: (category: string | null) => void;
  setTempPriceRange: (min: number | null, max: number | null) => void;
  setTempSort: (sort: SortOption) => void;
  resetTemp: (applied: FilterState) => void;
}

const defaultFilters: FilterState = {
  category: null,
  priceMin: null,
  priceMax: null,
  sort: 'featured',
};

// ============================================
// 🗄️ ZUSTAND STORE (estado temporal del sheet)
// ============================================

export const useFilterStore = create<FilterStore>((set) => ({
  temp: {
    ...defaultFilters,
    isSheetOpen: false,
  },

  openSheet: () =>
    set((state) => ({ temp: { ...state.temp, isSheetOpen: true } })),

  closeSheet: () =>
    set((state) => ({ temp: { ...state.temp, isSheetOpen: false } })),

  setTempCategory: (category) =>
    set((state) => ({ temp: { ...state.temp, category } })),

  setTempPriceRange: (min, max) =>
    set((state) => ({ temp: { ...state.temp, priceMin: min, priceMax: max } })),

  setTempSort: (sort) =>
    set((state) => ({ temp: { ...state.temp, sort } })),

  resetTemp: (applied) =>
    set({ temp: { ...applied, isSheetOpen: false } }),
}));

// ============================================
// 🎯 HOOK PRINCIPAL (lee/escribe URL params)
// ============================================

export function useProductFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Leer filtros actuales desde la URL
  const applied: FilterState = useMemo(() => ({
    category: searchParams.get('category') || null,
    priceMin: searchParams.get('priceMin')
      ? Number(searchParams.get('priceMin'))
      : null,
    priceMax: searchParams.get('priceMax')
      ? Number(searchParams.get('priceMax'))
      : null,
    sort: (searchParams.get('sort') as SortOption) || 'featured',
  }), [searchParams]);

  // Aplicar filtros → escribir a URL
  const applyFilters = useCallback(
    (filters: FilterState) => {
      const params = new URLSearchParams(searchParams.toString());

      // Limpiar filtros anteriores
      params.delete('category');
      params.delete('priceMin');
      params.delete('priceMax');
      params.delete('sort');

      // Escribir solo los que tienen valor
      if (filters.category) params.set('category', filters.category);
      if (filters.priceMin !== null) params.set('priceMin', String(filters.priceMin));
      if (filters.priceMax !== null) params.set('priceMax', String(filters.priceMax));
      if (filters.sort && filters.sort !== 'featured') params.set('sort', filters.sort);

      const queryString = params.toString();
      router.push(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [searchParams, router, pathname]
  );

  // Limpiar todos los filtros
  const clearFilters = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [router, pathname]);

  // Contar filtros activos (para el badge del botón)
  const activeCount = useMemo(() => {
    let count = 0;
    if (applied.category) count++;
    if (applied.priceMin !== null || applied.priceMax !== null) count++;
    if (applied.sort !== 'featured') count++;
    return count;
  }, [applied]);

  return {
    applied,
    applyFilters,
    clearFilters,
    activeCount,
  };
}

// ============================================
// 📋 CONSTANTES DE ORDENAMIENTO
// ============================================

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Destacados' },
  { value: 'price-asc', label: 'Precio: Menor a Mayor' },
  { value: 'price-desc', label: 'Precio: Mayor a Menor' },
  { value: 'newest', label: 'Más Recientes' },
  { value: 'name-asc', label: 'Nombre: A → Z' },
];