'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Flame, Star, Zap } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  isFeatured: boolean;
  rating: number;
  badge?: string;
}

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-limestone-light to-limestone-medium relative overflow-hidden">
      {/* Efecto de brasas de fondo */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-fire-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fire-yellow/5 rounded-full blur-3xl" />

      <div className="container-sns relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fire-orange/10 text-fire-orange mb-4">
            <Flame size={16} />
            <span className="font-oswald text-sm font-semibold uppercase tracking-wider">
              Los más populares
            </span>
          </div>
          <h2 className="font-oswald text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-dark mb-4">
            Parrillas <span className="text-gradient-fire">Destacadas</span>
          </h2>
          <p className="font-inter text-lg text-earth-stone max-w-2xl mx-auto">
            Las favoritas de nuestros grillmasters. Calidad premium, rendimiento excepcional.
          </p>
        </motion.div>

        {/* Grid de productos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 6).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card variant="product" padding="none" hoverable className="h-full group">
                {/* Imagen */}
                <div className="relative aspect-[4/5] overflow-hidden bg-limestone-medium">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Overlay con gradiente */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-4">
                      <Badge variant="featured" size="lg">
                        <Star size={12} className="mr-1" fill="currentColor" />
                        {product.badge}
                      </Badge>
                    </div>
                  )}

                  {/* Quick actions (hover) */}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <Button variant="primary" size="default" className="w-full" asChild>
                      <Link href={`/catalogo/${product.slug}`}>
                        Ver Detalles
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Contenido */}
                <CardContent className="p-6">
                  {/* Categoría */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-oswald text-xs font-semibold text-fire-orange uppercase tracking-wider">
                      {product.category}
                    </span>
                    {product.isFeatured && (
                      <Zap size={12} className="text-fire-yellow" fill="currentColor" />
                    )}
                  </div>

                  {/* Nombre */}
                  <h3 className="font-oswald text-xl font-bold text-charcoal-dark mb-2 group-hover:text-fire-orange transition-colors duration-300 line-clamp-2">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < product.rating ? 'text-fire-yellow' : 'text-limestone-dark'}
                        fill={i < product.rating ? 'currentColor' : 'none'}
                      />
                    ))}
                    <span className="font-inter text-xs text-earth-stone ml-2">
                      ({product.rating}.0)
                    </span>
                  </div>

                  {/* Precio */}
                  <div className="flex items-baseline gap-2">
                    <span className="font-oswald text-3xl font-bold text-fire-red">
                      ${product.price.toLocaleString()}
                    </span>
                    <span className="font-inter text-sm text-earth-stone">
                      {product.currency}
                    </span>
                  </div>
                </CardContent>

                {/* Footer */}
                <CardFooter className="p-6 pt-0">
                  <div className="w-full flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" asChild>
                      <Link href={`/cotizar/${product.slug}`}>
                        Cotizar
                      </Link>
                    </Button>
                    <Button variant="btc" size="sm" className="flex-1">
                      <Zap size={14} className="mr-1" />
                      Pagar con BTC
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA para ver todo el catálogo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button variant="secondary" size="lg" asChild>
            <Link href="/catalogo">
              Ver Catálogo Completo
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}