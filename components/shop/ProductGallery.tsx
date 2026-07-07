'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <div className="space-y-4">
      {/* Imagen Principal */}
      <div 
        className="relative aspect-square rounded-2xl overflow-hidden bg-limestone-medium group cursor-zoom-in"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
      >
        <Image
          src={images[selectedImage]}
          alt={`${productName} - Vista ${selectedImage + 1}`}
          fill
          className={cn(
            "object-cover transition-transform duration-700 ease-coal",
            isZoomed && "scale-110"
          )}
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        
        {/* Badge de imagen */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn size={20} className="text-charcoal-dark" />
        </div>

        {/* Indicador de imagen actual */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-charcoal-dark/80 backdrop-blur-sm text-white px-3 py-1 rounded-full font-oswald text-xs font-semibold">
          {selectedImage + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-3">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={cn(
              "relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300",
              selectedImage === index
                ? "border-fire-orange shadow-lg shadow-fire-orange/20 scale-95"
                : "border-transparent opacity-60 hover:opacity-100 hover:border-limestone-dark"
            )}
          >
            <Image
              src={img}
              alt={`${productName} thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="25vw"
            />
          </button>
        ))}
      </div>
    </div>
  );
}