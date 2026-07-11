// components/sanity/SanityImage.tsx
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/image';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { cn } from '@/lib/utils/cn';

interface SanityImageProps {
  source: SanityImageSource;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
  quality?: number;
  aspectRatio?: string; // '16/9', '4/3', '1/1', etc.
}

export function SanityImage({
  source,
  alt,
  width,
  height,
  className,
  priority = false,
  sizes = '100vw',
  fill = false,
  quality = 80,
  aspectRatio,
}: SanityImageProps) {
  if (!source) {
    // Fallback si no hay imagen
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-limestone-medium dark:bg-charcoal-dark text-earth-stone dark:text-limestone-dark',
          aspectRatio && `aspect-[${aspectRatio}]`,
          !aspectRatio && !fill && 'aspect-video',
          className
        )}
      >
        <span className="text-sm font-inter">Sin imagen</span>
      </div>
    );
  }

  const imageUrl = urlFor(source)
    .auto('format')
    .quality(quality)
    .width(width || 1200)
    .height(height || 800)
    .url();

  const blurUrl = urlFor(source).width(20).blur(50).url();

  if (fill) {
    return (
      <Image
        src={imageUrl}
        alt={alt}
        fill={fill}
        className={cn('object-cover', className)}
        priority={priority}
        sizes={sizes}
        placeholder="blur"
        blurDataURL={blurUrl}
      />
    );
  }

  return (
    <Image
      src={imageUrl}
      alt={alt}
      width={width || 1200}
      height={height || 800}
      className={cn(
        'object-cover transition-transform duration-500 ease-out',
        aspectRatio && `aspect-[${aspectRatio}]`,
        className
      )}
      priority={priority}
      sizes={sizes}
      placeholder="blur"
      blurDataURL={blurUrl}
    />
  );
}