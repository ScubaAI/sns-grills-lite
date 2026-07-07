'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

// ============================================
//  BUTTON VARIANTS - "Fuego y Tierra"
// ============================================

const buttonVariants = cva(
  // Base styles
  'inline-flex items-center justify-center gap-2 font-oswald font-semibold text-sm uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-orange focus-visible:ring-offset-2 focus-visible:ring-offset-limestone-light disabled:pointer-events-none disabled:opacity-50 tap-scale',
  {
    variants: {
      variant: {
        // Primario - "Fuego Vivo"
        primary: 'bg-gradient-to-r from-fire-orange to-fire-red text-white shadow-lg shadow-fire-orange/30 hover:shadow-xl hover:shadow-fire-orange/50 hover:-translate-y-1 active:translate-y-0',
        
        // Secundario - "Carbón Brillante"
        secondary: 'bg-charcoal-light text-white border-2 border-earth-stone shadow-md shadow-charcoal/20 hover:bg-charcoal-dark hover:border-fire-orange hover:-translate-y-1 active:translate-y-0',
        
        // Outline - "Piedra Caliza Luminosa"
        outline: 'bg-transparent text-earth-brown border-2 border-limestone-dark hover:bg-limestone-light hover:border-fire-orange hover:text-fire-orange hover:-translate-y-1 active:translate-y-0',
        
        // Ghost - Minimalista
        ghost: 'bg-transparent text-earth-brown hover:bg-limestone-medium hover:text-fire-orange',
        
        // Link - Solo texto con underline
        link: 'bg-transparent text-fire-orange underline-offset-4 hover:underline p-0 h-auto',
        
        // BTC - Especial para pagos con Bitcoin
        btc: 'bg-gradient-to-r from-fire-yellow via-fire-orange to-fire-red text-white shadow-lg shadow-fire-orange/40 hover:shadow-2xl hover:shadow-fire-orange/60 hover:-translate-y-1 animate-ember-glow',
      },
      size: {
        default: 'h-12 px-6 py-3 rounded-xl',
        sm: 'h-10 px-4 py-2 rounded-lg text-xs',
        lg: 'h-14 px-8 py-4 rounded-xl text-base',
        xl: 'h-16 px-10 py-5 rounded-2xl text-lg',
        icon: 'h-12 w-12 rounded-xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

// ============================================
// 🎯 BUTTON COMPONENT
// ============================================

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        aria-disabled={disabled}
        {...props}
      >
        {/* Loading spinner */}
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        
        {/* Left icon */}
        {!loading && leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        
        {/* Children */}
        <span>{children}</span>
        
        {/* Right icon */}
        {!loading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };