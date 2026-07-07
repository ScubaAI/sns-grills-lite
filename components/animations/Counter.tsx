'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface CounterProps {
  /** Valor final del contador */
  end: number;
  /** Valor inicial */
  start?: number;
  /** Duración en segundos */
  duration?: number;
  /** Prefijo (ej: "$", "+") */
  prefix?: string;
  /** Sufijo (ej: "+", "%", " MXN") */
  suffix?: string;
  /** Número de decimales */
  decimals?: number;
  /** Clase CSS adicional */
  className?: string;
  /** Activar al hacer scroll */
  scrollTrigger?: boolean;
}

export function Counter({
  end,
  start = 0,
  duration = 2,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
  scrollTrigger = true,
}: CounterProps) {
  const [count, setCount] = useState(start);
  const ref = useRef<HTMLSpanElement>(null);
  const countRef = useRef({ val: start });

  useEffect(() => {
    if (!ref.current) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      setCount(end);
      return;
    }

    const timeline = gsap.timeline({
      scrollTrigger: scrollTrigger
        ? {
            trigger: ref.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true,
          }
        : undefined,
    });

    timeline.to(countRef.current, {
      val: end,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        setCount(countRef.current.val);
      },
    });

    return () => {
      timeline.kill();
    };
  }, [end, start, duration, scrollTrigger]);

  const formatted = count.toFixed(decimals);

  return (
    <span ref={ref} className={cn('inline-block', className)}>
      {prefix}{formatted}{suffix}
    </span>
  );
}