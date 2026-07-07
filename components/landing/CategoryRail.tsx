'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, Wind, UtensilsCrossed, Package } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  productCount: number;
  image: string;
}

interface CategoryRailProps {
  categories: Category[];
}

const iconMap: Record<string, React.ReactNode> = {
  flame: <Flame size={32} />,
  wind: <Wind size={32} />,
  utensils: <UtensilsCrossed size={32} />,
  package: <Package size={32} />,
};

export function CategoryRail({ categories }: CategoryRailProps) {
  return (
    <section className="py-20 md:py-28 bg-limestone-light relative overflow-hidden">
      {/* Textura de fondo */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('/textures/stone-pattern.png')]" />

      <div className="container-sns relative z-10">
        {/* Header de sección */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-oswald text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-dark mb-4">
            Elige tu <span className="text-gradient-fire">Arma</span>
          </h2>
          <p className="font-inter text-lg text-earth-stone max-w-2xl mx-auto">
            Cada parrilla tiene su personalidad. Encuentra la que se adapte a tu estilo de asado.
          </p>
        </motion.div>

        {/* Grid de categorías */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={`/catalogo?category=${category.slug}`}>
                <Card
                  variant="product"
                  padding="lg"
                  hoverable
                  className="h-full group cursor-pointer"
                >
                  {/* Icono */}
                  <div className="mb-6 flex justify-center">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-fire-orange/10 to-fire-red/10 flex items-center justify-center text-fire-orange group-hover:from-fire-orange group-hover:to-fire-red group-hover:text-white transition-all duration-500">
                        {iconMap[category.icon] || <Flame size={32} />}
                      </div>
                      <div className="absolute inset-0 bg-fire-orange/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>

                  {/* Contenido */}
                  <div className="text-center">
                    <h3 className="font-oswald text-2xl font-bold text-charcoal-dark mb-2 group-hover:text-fire-orange transition-colors duration-300">
                      {category.name}
                    </h3>
                    <p className="font-inter text-sm text-earth-stone mb-4 leading-relaxed">
                      {category.description}
                    </p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-limestone-medium/50 group-hover:bg-fire-orange/10 transition-colors duration-300">
                      <span className="font-oswald text-xs font-semibold text-earth-brown group-hover:text-fire-orange uppercase tracking-wider">
                        {category.productCount} productos
                      </span>
                    </div>
                  </div>

                  {/* Flecha */}
                  <div className="mt-6 flex justify-center">
                    <div className="w-10 h-10 rounded-full bg-limestone-medium flex items-center justify-center group-hover:bg-fire-orange group-hover:text-white transition-all duration-300">
                      <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}