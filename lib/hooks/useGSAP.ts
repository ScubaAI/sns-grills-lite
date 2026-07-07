'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar plugins de GSAP
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface UseGSAPOptions {
  /** Desactivar animaciones si el usuario prefiere movimiento reducido */
  respectReducedMotion?: boolean;
  /** Delay inicial antes de iniciar animaciones */
  delay?: number;
}

/**
 * Hook personalizado para GSAP con cleanup automático
 * Maneja ScrollTrigger, animaciones y prefers-reduced-motion
 */
export function useGSAP(
  callback: (context: gsap.Context) => void | (() => void),
  options: UseGSAPOptions = {}
) {
  const { respectReducedMotion = true, delay = 0 } = options;
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const contextRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    // Verificar prefers-reduced-motion
    if (respectReducedMotion) {
      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      
      if (motionQuery.matches) {
        setShouldAnimate(false);
        return;
      }

      const handleChange = (e: MediaQueryListEvent) => {
        setShouldAnimate(!e.matches);
      };

      motionQuery.addEventListener('change', handleChange);
      return () => motionQuery.removeEventListener('change', handleChange);
    }

    setShouldAnimate(true);
  }, [respectReducedMotion]);

  useEffect(() => {
    if (!shouldAnimate) return;

    let timeoutId: NodeJS.Timeout;

    if (delay > 0) {
      timeoutId = setTimeout(() => {
        contextRef.current = gsap.context(callback);
      }, delay);
    } else {
      contextRef.current = gsap.context(callback);
    }

    // Cleanup
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (contextRef.current) {
        contextRef.current.revert();
      }
    };
  }, [shouldAnimate, callback, delay]);

  return { shouldAnimate };
}

/**
 * Hook para crear contexto GSAP con selector
 */
export function useGSAPContext(callback: (context: gsap.Context) => void) {
  const contextRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    contextRef.current = gsap.context(callback);
    return () => {
      if (contextRef.current) {
        contextRef.current.revert();
      }
    };
  }, [callback]);

  return contextRef;
}
