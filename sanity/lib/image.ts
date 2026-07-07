import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { client } from './client';

const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

// Helper para obtener URL optimizada
export function getSanityImageUrl(
  source: SanityImageSource,
  width?: number,
  height?: number
) {
  let url = builder.image(source).auto('format');

  if (width) url = url.width(width);
  if (height) url = url.height(height);

  return url.url();
}
