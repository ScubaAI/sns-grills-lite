'use client';

import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

// ============================================
// 🎬 VARIANTES DE ANIMACIÓN
// ============================================

export type RevealVariant = 
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'scale-in'
  | 'stone-reveal'
  | 'flame-rise'
  | 'blur-in'
  | 'rotate-in';

export type RevealEasing = 
  | 'fire'
  | 'coal'
  | 'smoke'
  | 'wood'
  | 'ember'
  | 'cinematic';

const easingMap: Record<RevealEasing, string> = {
  fire: 'back.out(1.7)',
  coal: 'power2.out',
  smoke: 'power1.out',
  wood: 'power3.out',
  ember: 'elastic.out(1, 0.5)',
  cinematic: 'power4.out',
};

interface ScrollRevealProps {
  children: ReactNode;
  /** Variante de animación */
  variant?: RevealVariant;
  /** Duración en segundos */
  duration?: number;
  /** Delay antes de animar */
  delay?: number;
  /** Easing function */
  easing?: RevealEasing;
  /** Offset desde el top del viewport (0-1) */
  threshold?: number;
  /** Desactivar en móvil */
  disableOnMobile?: boolean;
  /** Clase CSS adicional */
  className?: string;
  /** Trigger una sola vez o cada vez */
  once?: boolean;
}

export function ScrollReveal({
  children,
  variant = 'fade-up',
  duration = 0.8,
  delay = 0,
  easing = 'wood',
  threshold = 0.2,
  disableOnMobile = false,
  className,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    // Verificar prefers-reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      ref.current.style.opacity = '1';
      ref.current.style.transform = 'none';
      return;
    }

    // Verificar móvil
    if (disableOnMobile && window.innerWidth < 768) {
      ref.current.style.opacity = '1';
      return;
    }

    const element = ref.current;

    // Configurar estado inicial según variante
    const initialStates: Record<RevealVariant, gsap.TweenVars> = {
      'fade-up': { opacity: 0, y: 60 },
      'fade-down': { opacity: 0, y: -60 },
      'fade-left': { opacity: 0, x: 60 },
      'fade-right': { opacity: 0, x: -60 },
      'scale-in': { opacity: 0, scale: 0.8 },
      'stone-reveal': { 
        opacity: 0, 
        scale: 0.95,
        clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)'
      },
      'flame-rise': { 
        opacity: 0, 
        y: 40, 
        scale: 0.9,
        filter: 'blur(8px)'
      },
      'blur-in': { opacity: 0, filter: 'blur(20px)' },
      'rotate-in': { opacity: 0, rotation: -10, y: 40 },
    };

    // Crear animación
    const animation = gsap.fromTo(
      element,
      initialStates[variant],
      {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotation: 0,
        filter: 'blur(0px)',
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        duration,
        delay,
        ease: easingMap[easing],
        scrollTrigger: {
          trigger: element,
          start: `top ${100 - threshold * 100}%`,
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          once,
        },
      }
    );

    // Cleanup
    return () => {
      animation.kill();
    };
  }, [variant, duration, delay, easing, threshold, once, disableOnMobile]);

  return (
    <div
      ref={ref}
      className={cn('will-change-transform', className)}
      style={{ opacity: 0 }}
    >
      {children}
    </div>
  );
}

// ============================================
// 🎯 COMPONENTES PRE-CONFIGURADOS
// ============================================

interface PreConfiguredRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Revelado tipo "Fuego" - Dramático con blur */
export function FlameReveal({ children, className, delay = 0 }: PreConfiguredRevealProps) {
  return (
    <ScrollReveal variant="flame-rise" easing="fire" duration={1} delay={delay} className={className}>
      {children}
    </ScrollReveal>
  );
}

/** Revelado tipo "Piedra" - Clip-path dramático */
export function StoneReveal({ children, className, delay = 0 }: PreConfiguredRevealProps) {
  return (
    <ScrollReveal variant="stone-reveal" easing="coal" duration={0.8} delay={delay} className={className}>
      {children}
    </ScrollReveal>
  );
}

/** Revelado tipo "Humo" - Suave y etéreo */
export function SmokeReveal({ children, className, delay = 0 }: PreConfiguredRevealProps) {
  return (
    <ScrollReveal variant="fade-up" easing="smoke" duration={1.2} delay={delay} className={className}>
      {children}
    </ScrollReveal>
  );
}

/** Revelado tipo "Cinematográfico" - Dramático y controlado */
export function CinematicReveal({ children, className, delay = 0 }: PreConfiguredRevealProps) {
  return (
    <ScrollReveal variant="fade-up" easing="cinematic" duration={1.2} delay={delay} className={className}>
      {children}
    </ScrollReveal>
  );
}