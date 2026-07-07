'use client';

import { Star, Zap, MessageCircle, Calendar, Shield, Truck } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  category: string;
  rating: number;
  badge?: string;
  description: string;
}

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  // Configuración de BTCPay POS (en producción vendría de env o constants)
  const BTCPAY_POS_URL = process.env.NEXT_PUBLIC_BTCPAY_POS_URL || "https://btcpay.snsgrillsmerida.com/apps/POS/pos";
  const WHATSAPP_NUMBER = "5219991234567";
  const whatsappMessage = encodeURIComponent(`Hola, me interesa la ${product.name} (${product.slug}). ¿Podrían darme más detalles o agendar una demo?`);

  return (
    <div className="space-y-6">
      {/* Categoría y Badge */}
      <div className="flex items-center gap-3">
        <span className="font-oswald text-sm font-semibold text-fire-orange uppercase tracking-widest">
          {product.category}
        </span>
        {product.badge && (
          <Badge variant="featured" size="sm">
            {product.badge}
          </Badge>
        )}
      </div>

      {/* Título */}
      <h1 className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark leading-tight">
        {product.name}
      </h1>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={18}
              className={cn(
                i < product.rating ? "text-fire-yellow fill-fire-yellow" : "text-limestone-dark"
              )}
            />
          ))}
        </div>
        <span className="font-inter text-sm text-earth-stone">
          ({product.rating}.0) · 24 reseñas
        </span>
      </div>

      {/* Precio */}
      <div className="flex items-baseline gap-3 pt-4 border-t border-limestone-dark/20">
        <span className="font-oswald text-5xl font-bold text-fire-red">
          ${product.price.toLocaleString()}
        </span>
        <span className="font-inter text-lg text-earth-stone font-medium">
          {product.currency}
        </span>
        <span className="ml-auto font-oswald text-sm text-success bg-success/10 px-3 py-1 rounded-full font-semibold">
          En stock
        </span>
      </div>

      {/* Descripción corta */}
      <p className="font-inter text-lg text-earth-brown leading-relaxed">
        {product.description}
      </p>

      {/* ============================================
          BOTONES DE ACCIÓN (CTA)
          ============================================ */}
      <div className="space-y-3 pt-6">
        {/* Botón Principal: Pagar/Apartar con BTC */}
        <a
          href={`${BTCPAY_POS_URL}?item=${product.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Button 
            variant="btc" 
            size="xl" 
            className="w-full text-base shadow-2xl shadow-fire-orange/40 animate-ember-glow"
          >
            <Zap size={20} className="mr-2" fill="currentColor" />
            Apartar con Bitcoin (5% OFF)
          </Button>
        </a>

        {/* Botón Secundario: Cotizar por WhatsApp */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Button 
            variant="outline" 
            size="xl" 
            className="w-full text-base border-success/30 text-success hover:bg-success hover:text-white"
          >
            <MessageCircle size={20} className="mr-2" />
            Cotizar por WhatsApp
          </Button>
        </a>

        {/* Botón Terciario: Agendar Demo */}
        <a
          href="/asesoria"
          className="block"
        >
          <Button 
            variant="ghost" 
            size="lg" 
            className="w-full text-earth-brown hover:text-fire-orange"
          >
            <Calendar size={18} className="mr-2" />
            Agendar Demostración en Showroom
          </Button>
        </a>
      </div>

      {/* ============================================
          TRUST BADGES (Garantía y Envío)
          ============================================ */}
      <div className="grid grid-cols-2 gap-4 pt-6 border-t border-limestone-dark/20">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-fire-orange/10 text-fire-orange">
            <Shield size={20} />
          </div>
          <div>
            <p className="font-oswald text-sm font-bold text-charcoal-dark">Garantía Oficial</p>
            <p className="font-inter text-xs text-earth-stone">2 años SnS Grills</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-fire-orange/10 text-fire-orange">
            <Truck size={20} />
          </div>
          <div>
            <p className="font-oswald text-sm font-bold text-charcoal-dark">Envío Península</p>
            <p className="font-inter text-xs text-earth-stone">Gratis en Mérida</p>
          </div>
        </div>
      </div>
    </div>
  );
}