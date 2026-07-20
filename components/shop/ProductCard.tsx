'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Flame, Star, Zap, Eye, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useCartContext } from '@/components/shop/CartProvider';

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  isFeatured?: boolean;
  rating?: number;
  badge?: string;
}

export function ProductCard({
  name,
  slug,
  price,
  currency,
  image,
  category,
  isFeatured,
  rating = 5,
  badge,
}: ProductCardProps) {
  const { addItem, setIsOpen: setIsCartOpen } = useCartContext();

  const handleAddToCart = () => {
    addItem({
      id: slug,
      name,
      slug,
      price,
      currency,
      image,
      category,
    });
    setIsCartOpen(true);
  };

  return (
    <Card variant="product" padding="none" hoverable className="h-full flex flex-col group">
      {/* ============================================
          IMAGEN Y BADGES
          ============================================ */}
      <div className="relative aspect-[4/5] overflow-hidden bg-limestone-medium">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-coal"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
        
        {/* Overlay cinematográfico al hacer hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 via-charcoal-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badges superpuestos */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {badge && (
            <Badge variant="featured" size="sm">
              <Star size={10} className="mr-1" fill="currentColor" />
              {badge}
            </Badge>
          )}
          {isFeatured && (
            <Badge variant="heritage" size="sm">
              <Flame size={10} className="mr-1" />
              Destacado
            </Badge>
          )}
        </div>

        {/* Botón de vista rápida (aparece en hover) */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
          <Button variant="primary" size="sm" className="w-full shadow-xl" asChild>
            <Link href={`/catalogo/${slug}`}>
              <Eye size={16} className="mr-2" />
              Ver Detalles
            </Link>
          </Button>
        </div>
      </div>

      {/* ============================================
          CONTENIDO
          ============================================ */}
      <CardContent className="p-5 flex-1 flex flex-col">
        {/* Categoría */}
        <div className="flex items-center justify-between mb-2">
          <span className="font-oswald text-[10px] font-semibold text-fire-orange uppercase tracking-widest">
            {category}
          </span>
          {isFeatured && (
            <Zap size={12} className="text-fire-yellow" fill="currentColor" />
          )}
        </div>

        {/* Nombre */}
        <Link href={`/catalogo/${slug}`} className="block mb-3">
          <h3 className="font-oswald text-lg font-bold text-charcoal-dark leading-tight group-hover:text-fire-orange transition-colors duration-300 line-clamp-2">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className={i < rating ? 'text-fire-yellow' : 'text-limestone-dark'}
              fill={i < rating ? 'currentColor' : 'none'}
            />
          ))}
          <span className="font-inter text-[10px] text-earth-stone ml-1">
            ({rating}.0)
          </span>
        </div>

        {/* Precio (empujado al fondo) */}
        <div className="mt-auto pt-4 border-t border-limestone-dark/20">
          <div className="flex items-baseline gap-2">
            <span className="font-oswald text-2xl font-bold text-fire-red">
              ${price.toLocaleString()}
            </span>
            <span className="font-inter text-xs text-earth-stone font-medium">
              {currency}
            </span>
          </div>
        </div>
      </CardContent>

      {/* ============================================
          FOOTER (Acciones rápidas)
          ============================================ */}
      <CardFooter className="p-5 pt-0">
        <div className="w-full flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 text-[10px]" asChild>
            <Link href={`/cotizar/${slug}`}>
              Cotizar
            </Link>
          </Button>
          <Button 
            variant="btc" 
            size="sm" 
            className="flex-1 text-[10px]"
            onClick={handleAddToCart}
          >
            <ShoppingCart size={12} className="mr-1" />
            Agregar
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}