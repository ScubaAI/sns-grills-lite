import Link from 'next/link';
import { ProductCard } from './ProductCard';

interface Product {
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

interface RelatedProductsProps {
  products: Product[];
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <div>
      <h2 className="font-oswald text-3xl md:text-4xl font-bold text-charcoal-dark mb-8">
        Productos <span className="text-fire-orange">Relacionados</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link key={product.id} href={`/catalogo/${product.slug}`}>
            <ProductCard {...product} />
          </Link>
        ))}
      </div>
    </div>
  );
}