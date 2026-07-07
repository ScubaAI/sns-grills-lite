'use client';

import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

// ============================================
// 🎬 TIPOS DE SPLIT
// ============================================

export type SplitType = 'chars' | 'words' | 'lines' | 'words-chars';

export type TextAnimation = 
  | 'fade-up'
  | 'fade-down'
  | 'scale-in'
  | 'rotate-in'
  | 'blur-in'
  | 'flame-rise'
  | 'typewriter';

interface TextSplitterProps {
  children: string;
  /** Tipo de división */
  splitType?: SplitType;
  /** Animación a aplicar */
  animation?: TextAnimation;
  /** Delay entre cada elemento (en segundos) */
  stagger?: number;
  /** Duración de cada animación */
  duration?: number;
  /** Easing */
  easing?: string;
  /** Clase CSS para el contenedor */
  className?: string;
  /** Clase CSS para cada elemento */
  elementClassName?: string;
  /** Activar al hacer scroll */
  scrollTrigger?: boolean;
  /** Threshold del scroll trigger */
  threshold?: number;
  /** Desactivar en móvil */
  disableOnMobile?: boolean;
}

export function TextSplitter({
  children,
  splitType = 'words',
  animation = 'fade-up',
  stagger = 0.05,
  duration = 0.6,
  easing = 'back.out(1.7)',
  className,
  elementClassName,
  scrollTrigger = true,
  threshold = 0.2,
  disableOnMobile = false,
}: TextSplitterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Verificar prefers-reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      return;
    }

    // Verificar móvil
    if (disableOnMobile && window.innerWidth < 768) {
      return;
    }

    const container = containerRef.current;
    const text = children;

    // Dividir texto según tipo
    let elements: string[] = [];

    switch (splitType) {
      case 'chars':
        elements = text.split('');
        break;
      case 'words':
        elements = text.split(' ');
        break;
      case 'lines':
        elements = text.split('\n');
        break;
      case 'words-chars':
        // Primero dividir en palabras, luego cada palabra en caracteres
        const words = text.split(' ');
        elements = words.flatMap((word, wordIndex) => {
          const chars = word.split('');
          return chars.map((char, charIndex) => ({
            text: char,
            isLast: charIndex === chars.length - 1,
            wordIndex,
          }));
        });
        break;
    }

    // Renderizar elementos
    container.innerHTML = '';

    if (splitType === 'words-chars') {
      // Renderizar palabras con caracteres individuales
      const words = text.split(' ');
      words.forEach((word, wordIndex) => {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'inline-block mr-[0.3em]';
        
        word.split('').forEach((char, charIndex) => {
          const charSpan = document.createElement('span');
          charSpan.className = `inline-block ${elementClassName || ''}`;
          charSpan.textContent = char;
          wordSpan.appendChild(charSpan);
          elementsRef.current.push(charSpan);
        });

        container.appendChild(wordSpan);
      });
    } else {
      // Renderizar elementos simples
      elements.forEach((text, index) => {
        const span = document.createElement('span');
        span.className = `inline-block ${elementClassName || ''}`;
        span.textContent = text;
        
        if (splitType === 'words' && index < elements.length - 1) {
          span.style.marginRight = '0.3em';
        }
        
        container.appendChild(span);
        elementsRef.current.push(span);
      });
    }

    // Configurar estado inicial según animación
    const initialStates: Record<TextAnimation, gsap.TweenVars> = {
      'fade-up': { opacity: 0, y: 40 },
      'fade-down': { opacity: 0, y: -40 },
      'scale-in': { opacity: 0, scale: 0.5 },
      'rotate-in': { opacity: 0, rotation: -90, y: 20 },
      'blur-in': { opacity: 0, filter: 'blur(10px)' },
      'flame-rise': { opacity: 0, y: 60, scale: 0.8, filter: 'blur(4px)' },
      'typewriter': { opacity: 0, x: -20 },
    };

    // Crear animación
    const elements = elementsRef.current.filter(Boolean);
    
    const timeline = gsap.timeline({
      scrollTrigger: scrollTrigger
        ? {
            trigger: container,
            start: `top ${100 - threshold * 100}%`,
            toggleActions: 'play none none reverse',
            once: true,
          }
        : undefined,
    });

    timeline.fromTo(
      elements,
      initialStates[animation],
      {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotation: 0,
        filter: 'blur(0px)',
        duration,
        stagger,
        ease: easing,
      }
    );

    // Cleanup
    return () => {
      timeline.kill();
      elementsRef.current = [];
    };
  }, [children, splitType, animation, stagger, duration, easing, scrollTrigger, threshold, disableOnMobile, elementClassName]);

  return (
    <div
      ref={containerRef}
      className={cn('inline-block overflow-hidden', className)}
      aria-label={children}
    />
  );
}

// ============================================
// 🎯 COMPONENTES PRE-CONFIGURADOS
// ============================================

/** Texto que aparece palabra por palabra */
export function WordReveal({ children, className }: { children: string; className?: string }) {
  return (
    <TextSplitter
      splitType="words"
      animation="fade-up"
      stagger={0.08}
      easing="back.out(1.7)"
      className={className}
    >
      {children}
    </TextSplitter>
  );
}

/** Texto que aparece letra por letra (efecto typewriter) */
export function CharReveal({ children, className }: { children: string; className?: string }) {
  return (
    <TextSplitter
      splitType="chars"
      animation="fade-up"
      stagger={0.03}
      easing="power2.out"
      className={className}
    >
      {children}
    </TextSplitter>
  );
}

/** Texto con efecto de llama (dramático) */
export function FlameText({ children, className }: { children: string; className?: string }) {
  return (
    <TextSplitter
      splitType="words-chars"
      animation="flame-rise"
      stagger={0.02}
      duration={0.8}
      easing="back.out(2)"
      className={className}
    >
      {children}
    </TextSplitter>
  );
}

/** Texto con efecto de máquina de escribir */
export function TypewriterText({ children, className }: { children: string; className?: string }) {
  return (
    <TextSplitter
      splitType="chars"
      animation="typewriter"
      stagger={0.05}
      easing="power1.out"
      className={className}
    >
      {children}
    </TextSplitter>
  );
}