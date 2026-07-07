import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combina clases de Tailwind de forma inteligente
 * Elimina conflictos y duplicados automáticamente
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}