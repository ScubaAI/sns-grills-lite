'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

// ============================================
// 📝 INPUT VARIANTS - "Campos de Piedra"
// ============================================

const inputVariants = cva(
  // Base styles
  'flex w-full rounded-xl border bg-white font-inter text-sm text-charcoal-light placeholder:text-earth-stone/60 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-limestone-light disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        // Default - "Piedra Caliza"
        default: 'border-limestone-dark/40 focus-visible:ring-fire-orange focus-visible:border-fire-orange hover:border-earth-clay',
        
        // Error - "Fuego Rojo"
        error: 'border-error focus-visible:ring-error focus-visible:border-error bg-error/5',
        
        // Success - "Verde Yucatán"
        success: 'border-success focus-visible:ring-success focus-visible:border-success bg-success/5',
        
        // Disabled - "Gris Caliza"
        disabled: 'border-disabled bg-limestone-medium/50 cursor-not-allowed',
      },
      size: {
        default: 'h-12 px-4 py-3',
        sm: 'h-10 px-3 py-2 text-xs',
        lg: 'h-14 px-5 py-4 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

// ============================================
//  INPUT COMPONENT
// ============================================

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size, label, error, helperText, leftIcon, rightIcon, id, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    
    return (
      <div className="w-full space-y-2">
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="block font-oswald text-sm font-semibold text-earth-brown uppercase tracking-wider"
          >
            {label}
            {props.required && <span className="text-fire-red ml-1">*</span>}
          </label>
        )}
        
        {/* Input wrapper */}
        <div className="relative">
          {/* Left icon */}
          {leftIcon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-earth-stone pointer-events-none">
              {leftIcon}
            </div>
          )}
          
          {/* Input */}
          <input
            id={inputId}
            className={cn(
              inputVariants({ variant: error ? 'error' : variant, size, className }),
              leftIcon && 'pl-11',
              rightIcon && 'pr-11'
            )}
            ref={ref}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
            {...props}
          />
          
          {/* Right icon */}
          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-earth-stone pointer-events-none">
              {rightIcon}
            </div>
          )}
        </div>
        
        {/* Error message */}
        {error && (
          <p
            id={`${inputId}-error`}
            className="font-inter text-xs text-error flex items-center gap-1 animate-flame-rise"
            role="alert"
          >
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
        
        {/* Helper text */}
        {helperText && !error && (
          <p
            id={`${inputId}-helper`}
            className="font-inter text-xs text-earth-stone"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input, inputVariants };