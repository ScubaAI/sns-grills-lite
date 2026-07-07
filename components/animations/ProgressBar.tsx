'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface ProgressBarProps {
  /** Porcentaje (0-100) */
  percentage: number;
  /** Color de la barra */
  color?: 'fire' | 'success' | 'warning' | 'info';
  /** Clase CSS adicional */
  className?: string;
  /** Mostrar etiqueta de porcentaje */
  showLabel?: boolean;
  /** Activar al hacer scroll */
  scrollTrigger?: boolean;
}

const colorMap = {
  fire: 'from-fire-orange to-fire-red',
  success: 'from-success to-green-600',
  warning: 'from-warning to-amber-600',
  info: 'from-info to-blue-600',
};

export function ProgressBar({
  percentage,
  color = 'fire',
  className,
  showLabel = true,
  scrollTrigger = true,
}: ProgressBarProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      barRef.current.style.width = `${percentage}%`;
      return;
    }

    const animation = gsap.fromTo(
      barRef.current,
      { width: 0 },
      {
        width: `${percentage}%`,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: scrollTrigger
          ? {
              trigger: barRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
              once: true,
            }
          : undefined,
      }
    );

    return () => {
      animation.kill();
    };
  }, [percentage, scrollTrigger]);

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between mb-2">
          <span className="font-oswald text-sm font-semibold text-charcoal-dark">
            Progreso
          </span>
          <span className="font-oswald text-sm font-bold text-fire-orange">
            {percentage}%
          </span>
        </div>
      )}
      <div className="w-full h-3 bg-limestone-medium rounded-full overflow-hidden">
        <div
          ref={barRef}
          className={`h-full bg-gradient-to-r ${colorMap[color]} rounded-full`}
          style={{ width: 0 }}
        />
      </div>
    </div>
  );
}