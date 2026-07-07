'use client';

import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxLayerProps {
  children: ReactNode;
  /** Velocidad del parallax (negativo = más lento, positivo = más rápido) */
  speed?: number;
  /** Dirección (vertical u horizontal) */
  direction?: 'vertical' | 'horizontal';
  /** Clase CSS adicional */
  className?: string;
  /** Desactivar en móvil */
  disableOnMobile?: boolean;
}

export function ParallaxLayer({
  children,
  speed = -0.3,
  direction = 'vertical',
  className,
  disableOnMobile = true,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    // Verificar prefers-reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    // Verificar móvil
    if (disableOnMobile && window.innerWidth < 768) return;

    const element = ref.current;

    const animation = gsap.to(element, {
      [direction === 'vertical' ? 'y' : 'x']: speed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    return () => {
      animation.kill();
    };
  }, [speed, direction, disableOnMobile]);

  return (
    <div ref={ref} className={cn('will-change-transform', className)}>
      {children}
    </div>
  );
}
