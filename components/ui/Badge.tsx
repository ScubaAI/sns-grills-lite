'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

// ============================================
// 🎯 BADGE VARIANTS - "Etiquetas Vivas"
// ============================================

const badgeVariants = cva(
  // Base styles
  'inline-flex items-center gap-1.5 rounded-full font-oswald font-semibold text-xs uppercase tracking-wider transition-all duration-300',
  {
    variants: {
      variant: {
        // Featured - "Brasa Destacada"
        featured: 'bg-gradient-to-r from-fire-orange to-fire-yellow text-white shadow-md shadow-fire-orange/30 animate-ember-glow',
        
        // Heritage - "Tradición"
        heritage: 'bg-earth-sand text-earth-brown border-l-4 border-fire-orange',
        
        // Certified - "Certificado SnS"
        certified: 'bg-sns-blue text-white shadow-md shadow-sns-blue/30',
        
        // New - "Nuevo"
        new: 'bg-gradient-to-r from-flame-glow to-fire-yellow text-charcoal-dark shadow-md shadow-flame-glow/30 animate-pulse-slow',
        
        // Success - "Éxito"
        success: 'bg-success text-white shadow-md shadow-success/30',
        
        // Warning - "Advertencia"
        warning: 'bg-warning text-charcoal-dark shadow-md shadow-warning/30',
        
        // Error - "Error"
        error: 'bg-error text-white shadow-md shadow-error/30',
        
        // Info - "Información"
        info: 'bg-info text-white shadow-md shadow-info/30',
        
        // Outline - "Borde"
        outline: 'bg-transparent border-2 border-limestone-dark text-earth-brown',
      },
      size: {
        default: 'px-3 py-1',
        sm: 'px-2 py-0.5 text-[10px]',
        lg: 'px-4 py-1.5 text-sm',
      },
    },
    defaultVariants: {
      variant: 'featured',
      size: 'default',
    },
  }
);

// ============================================
// 🎯 BADGE COMPONENT
// ============================================

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size, className }))} {...props} />
  );
}

export { Badge, badgeVariants };