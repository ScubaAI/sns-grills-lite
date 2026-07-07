'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

// ============================================
// 🃏 CARD VARIANTS - "Piedras Vivas"
// ============================================

const cardVariants = cva(
  // Base styles
  'relative overflow-hidden rounded-2xl transition-all duration-500 ease-coal',
  {
    variants: {
      variant: {
        // Default - "Piedra Caliza"
        default: 'bg-limestone-light border border-limestone-dark/20 shadow-md shadow-earth-brown/8',
        
        // Featured - "Brasa Destacada"
        featured: 'bg-gradient-to-br from-limestone-light to-earth-sand/20 border-2 border-fire-orange/30 shadow-lg shadow-fire-orange/20 hover:shadow-xl hover:shadow-fire-orange/30',
        
        // Product - "Catálogo"
        product: 'bg-white border border-limestone-dark/20 shadow-md shadow-earth-brown/8 hover:shadow-xl hover:-translate-y-2 hover:border-fire-orange/50 group',
        
        // Glass - "Humo y Cristal"
        glass: 'bg-white/70 backdrop-blur-xl border border-limestone-dark/20 shadow-lg shadow-earth-brown/10',
        
        // Dark - "Carbón"
        dark: 'bg-charcoal-dark border border-charcoal-light/20 shadow-lg shadow-charcoal/30',
      },
      padding: {
        none: 'p-0',
        sm: 'p-4',
        default: 'p-6',
        lg: 'p-8',
      },
      hoverable: {
        true: 'cursor-pointer hover-lift',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'default',
      hoverable: false,
    },
  }
);

// ============================================
// 🎯 CARD COMPONENT
// ============================================

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  asChild?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, hoverable, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, padding, hoverable, className }))}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

// ============================================
// 🎯 CARD HEADER
// ============================================

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

// ============================================
// 🎯 CARD TITLE
// ============================================

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('font-oswald text-2xl font-semibold leading-tight tracking-tight text-charcoal-dark', className)}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

// ============================================
// 🎯 CARD DESCRIPTION
// ============================================

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('font-inter text-sm text-earth-stone leading-relaxed', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

// ============================================
// 🎯 CARD CONTENT
// ============================================

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
));
CardContent.displayName = 'CardContent';

// ============================================
// 🎯 CARD FOOTER
// ============================================

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-0', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  cardVariants,
};