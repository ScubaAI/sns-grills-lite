'use client';

import { FilterBar } from './FilterBar';
import { FilterTriggerButton, MobileFilterSheet } from '@/components/layout/MobileFilterSheet';
import { useProductFilters } from '@/lib/hooks/useProductFilters';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface CatalogFiltersProps {
  categories: Category[];
}

export function CatalogFilters({ categories }: CatalogFiltersProps) {
  const { activeCount } = useProductFilters();

  const mobileFilterCategories = categories.map((cat) => ({
    _id: cat.id,
    title: cat.name,
    slug: cat.slug,
  }));

  return (
    <>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-4">
          <FilterBar categories={categories} />
        </div>
        <FilterTriggerButton activeCount={activeCount} />
      </div>
      <MobileFilterSheet categories={mobileFilterCategories} />
    </>
  );
}
