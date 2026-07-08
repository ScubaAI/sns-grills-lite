// components/layout/MobileFilterSheet.tsx
'use client';

import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, SlidersHorizontal, ChevronUp, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';
import {
  useFilterStore,
  useProductFilters,
  SORT_OPTIONS,
  type SortOption,
} from '@/lib/hooks/useProductFilters';

// ============================================
// 📦 TIPOS
// ============================================

interface Category {
  _id: string;
  title: string;
  slug: string;
}

interface MobileFilterSheetProps {
  categories: Category[];
  priceRange?: { min: number; max: number };
}

// ============================================
// 🎬 PRICE RANGE PRESETS (accesos rápidos)
// ============================================

const PRICE_PRESETS = [
  { label: 'Hasta $5,000', min: null, max: 5000 },
  { label: '$5,000 – $15,000', min: 5000, max: 15000 },
  { label: '$15,000 – $30,000', min: 15000, max: 30000 },
  { label: '$30,000+', min: 30000, max: null },
];

// ============================================
// 🏗️ COMPONENTE PRINCIPAL
// ============================================

export function MobileFilterSheet({ categories, priceRange }: MobileFilterSheetProps) {
  const { applied, applyFilters, clearFilters } = useProductFilters();
  const {
    temp,
    openSheet,
    closeSheet,
    setTempCategory,
    setTempPriceRange,
    setTempSort,
    resetTemp,
  } = useFilterStore();

  // Sincronizar estado temporal con filtros aplicados al abrir
  useEffect(() => {
    if (temp.isSheetOpen) {
      resetTemp(applied);
    }
  }, [temp.isSheetOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Cerrar con Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSheet();
    };
    if (temp.isSheetOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [temp.isSheetOpen, closeSheet]);

  // Aplicar y cerrar
  const handleApply = useCallback(() => {
    applyFilters({
      category: temp.category,
      priceMin: temp.priceMin,
      priceMax: temp.priceMax,
      sort: temp.sort,
    });
    closeSheet();
  }, [temp, applyFilters, closeSheet]);

  // Limpiar todo
  const handleClear = useCallback(() => {
    resetTemp({
      category: null,
      priceMin: null,
      priceMax: null,
      sort: 'featured',
    });
    clearFilters();
    closeSheet();
  }, [resetTemp, clearFilters, closeSheet]);

  // Verificar si un preset de precio está activo
  const isPresetActive = (min: number | null, max: number | null) =>
    temp.priceMin === min && temp.priceMax === max;

  return (
    <AnimatePresence>
      {temp.isSheetOpen && (
        <>
          {/* ═══════ BACKDROP — efecto humo ═══════ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeSheet}
            className="fixed inset-0 z-40 bg-charcoal-dark/60 dark:bg-black/70 backdrop-blur-sm md:hidden"
          />

          {/* ═══════ BOTTOM SHEET ═══════ */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{
              type: 'spring',
              damping: 28,
              stiffness: 220,
              mass: 0.8,
            }}
            className="fixed bottom-0 left-0 right-0 z-50 max-h-[90vh] rounded-t-3xl bg-limestone-light dark:bg-charcoal-dark shadow-2xl shadow-fire-orange/10 md:hidden flex flex-col"
          >
            {/* ─── Drag Handle ─── */}
            <div className="flex items-center justify-center pt-3 pb-1">
              <div className="w-10 h-1.5 rounded-full bg-limestone-dark dark:bg-charcoal-light" />
            </div>

            {/* ─── Header ─── */}
            <div className="flex items-center justify-between px-6 pb-4 border-b border-limestone-dark/30 dark:border-charcoal-light/30">
              <div className="flex items-center gap-3">
                <SlidersHorizontal
                  size={20}
                  className="text-fire-orange"
                  strokeWidth={2}
                />
                <h2 className="font-oswald text-xl font-bold uppercase tracking-wide text-charcoal-dark dark:text-limestone-light">
                  Filtrar
                </h2>
              </div>
              <button
                onClick={closeSheet}
                className="rounded-full p-2 text-earth-stone dark:text-limestone-dark hover:bg-limestone-medium dark:hover:bg-charcoal-light transition-colors"
                aria-label="Cerrar filtros"
              >
                <X size={22} strokeWidth={2.5} />
              </button>
            </div>

            {/* ─── Scrollable Content ─── */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5 space-y-8">

              {/* ═══ SECCIÓN: Categorías ═══ */}
              <section>
                <h3 className="font-oswald text-sm font-semibold uppercase tracking-wider text-earth-stone dark:text-limestone-dark mb-3">
                  Categoría
                </h3>
                <div className="flex flex-wrap gap-2">
                  {/* Chip "Todas" */}
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setTempCategory(null)}
                    className={cn(
                      'rounded-full px-4 py-2.5 font-oswald text-sm font-medium uppercase tracking-wide transition-all duration-300',
                      temp.category === null
                        ? 'bg-gradient-to-r from-fire-orange to-fire-red text-white shadow-lg shadow-fire-orange/30'
                        : 'bg-limestone-medium dark:bg-charcoal-light text-earth-brown dark:text-limestone-medium border border-limestone-dark/50 dark:border-charcoal-light/50 hover:border-fire-orange/50 hover:text-fire-orange'
                    )}
                  >
                    Todas
                  </motion.button>

                  {/* Chips de categoría */}
                  {categories.map((cat) => (
                    <motion.button
                      key={cat._id}
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setTempCategory(
                          temp.category === cat.slug ? null : cat.slug
                        )
                      }
                      className={cn(
                        'rounded-full px-4 py-2.5 font-oswald text-sm font-medium uppercase tracking-wide transition-all duration-300',
                        temp.category === cat.slug
                          ? 'bg-gradient-to-r from-fire-orange to-fire-red text-white shadow-lg shadow-fire-orange/30'
                          : 'bg-limestone-medium dark:bg-charcoal-light text-earth-brown dark:text-limestone-medium border border-limestone-dark/50 dark:border-charcoal-light/50 hover:border-fire-orange/50 hover:text-fire-orange'
                      )}
                    >
                      {cat.title}
                    </motion.button>
                  ))}
                </div>
              </section>

              {/* ═══ SECCIÓN: Rango de Precio ═══ */}
              <section>
                <h3 className="font-oswald text-sm font-semibold uppercase tracking-wider text-earth-stone dark:text-limestone-dark mb-3">
                  Rango de Precio
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {PRICE_PRESETS.map((preset) => (
                    <motion.button
                      key={preset.label}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        if (isPresetActive(preset.min, preset.max)) {
                          setTempPriceRange(null, null);
                        } else {
                          setTempPriceRange(preset.min, preset.max);
                        }
                      }}
                      className={cn(
                        'rounded-xl px-3 py-3 font-inter text-sm font-medium text-left transition-all duration-300 border',
                        isPresetActive(preset.min, preset.max)
                          ? 'bg-fire-orange/10 dark:bg-fire-orange/15 border-fire-orange text-fire-orange shadow-md shadow-fire-orange/10'
                          : 'bg-limestone-medium dark:bg-charcoal-light border-limestone-dark/40 dark:border-charcoal-light/40 text-earth-brown dark:text-limestone-medium hover:border-fire-orange/40'
                      )}
                    >
                      {preset.label}
                    </motion.button>
                  ))}
                </div>

                {/* Indicador de precio personalizado */}
                {(temp.priceMin !== null || temp.priceMax !== null) &&
                  !PRICE_PRESETS.some((p) => isPresetActive(p.min, p.max)) && (
                    <p className="mt-3 font-inter text-sm text-fire-orange dark:text-fire-yellow">
                      💰 ${temp.priceMin?.toLocaleString() ?? '0'} – $
                      {temp.priceMax?.toLocaleString() ?? '∞'}
                    </p>
                  )}
              </section>

              {/* ═══ SECCIÓN: Ordenar por ═══ */}
              <section>
                <h3 className="font-oswald text-sm font-semibold uppercase tracking-wider text-earth-stone dark:text-limestone-dark mb-3">
                  Ordenar por
                </h3>
                <div className="space-y-1">
                  {SORT_OPTIONS.map((option) => (
                    <motion.button
                      key={option.value}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setTempSort(option.value)}
                      className={cn(
                        'w-full flex items-center justify-between rounded-xl px-4 py-3.5 transition-all duration-300',
                        temp.sort === option.value
                          ? 'bg-fire-orange/10 dark:bg-fire-orange/15 text-fire-orange'
                          : 'text-earth-brown dark:text-limestone-medium hover:bg-limestone-medium dark:hover:bg-charcoal-light'
                      )}
                    >
                      <span
                        className={cn(
                          'font-inter text-sm font-medium',
                          temp.sort === option.value && 'font-semibold'
                        )}
                      >
                        {option.label}
                      </span>

                      {/* Radio visual */}
                      <div
                        className={cn(
                          'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300',
                          temp.sort === option.value
                            ? 'border-fire-orange'
                            : 'border-limestone-dark dark:border-charcoal-light'
                        )}
                      >
                        <motion.div
                          initial={false}
                          animate={{
                            scale: temp.sort === option.value ? 1 : 0,
                            opacity: temp.sort === option.value ? 1 : 0,
                          }}
                          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                          className="w-2.5 h-2.5 rounded-full bg-fire-orange"
                        />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </section>
            </div>

            {/* ─── Sticky Footer Actions ─── */}
            <div className="border-t border-limestone-dark/30 dark:border-charcoal-light/30 px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="flex gap-3">
                {/* Botón Limpiar */}
                <button
                  onClick={handleClear}
                  className="flex items-center justify-center gap-2 flex-1 rounded-xl border border-limestone-dark/50 dark:border-charcoal-light/50 py-4 font-oswald text-sm font-semibold uppercase tracking-wider text-earth-stone dark:text-limestone-dark hover:bg-limestone-medium dark:hover:bg-charcoal-light transition-all duration-300"
                >
                  <RotateCcw size={16} />
                  Limpiar
                </button>

                {/* Botón Aplicar — Fuego Vivo */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleApply}
                  className="flex items-center justify-center gap-2 flex-[2] rounded-xl bg-gradient-to-r from-fire-orange to-fire-red py-4 font-oswald text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-fire-orange/30 transition-all duration-300 hover:shadow-xl hover:shadow-fire-orange/40 animate-ember-glow"
                >
                  Aplicar Filtros
                  <ChevronUp size={16} className="rotate-90" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ============================================
// 🔘 BOTÓN TRIGGER (para el FilterBar)
// ============================================

interface FilterTriggerButtonProps {
  activeCount: number;
}

export function FilterTriggerButton({ activeCount }: FilterTriggerButtonProps) {
  const openSheet = useFilterStore((s) => s.openSheet);

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={openSheet}
      className="relative flex items-center gap-2 rounded-xl border border-limestone-dark/50 dark:border-charcoal-light/50 bg-limestone-light dark:bg-charcoal-dark px-4 py-3 font-oswald text-sm font-semibold uppercase tracking-wider text-earth-brown dark:text-limestone-medium hover:border-fire-orange/50 hover:text-fire-orange transition-all duration-300 md:hidden"
    >
      <SlidersHorizontal size={18} strokeWidth={2} />
      Filtros
      {activeCount > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-fire-red text-[10px] font-bold text-white"
        >
          {activeCount}
        </motion.span>
      )}
    </motion.button>
  );
}