'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils/cn';

interface EmberCanvasProps {
  className?: string;
  particleCount?: number;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  hue: number;
  life: number;
  maxLife: number;
}

export function EmberCanvas({ className, particleCount = 60 }: EmberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configurar tamaño del canvas
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Inicializar partículas
    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push(createParticle(canvas));
      }
    };

    const createParticle = (canvas: HTMLCanvasElement): Particle => {
      const maxLife = Math.random() * 200 + 100;
      return {
        x: Math.random() * canvas.offsetWidth,
        y: canvas.offsetHeight + Math.random() * 100,
        size: Math.random() * 3 + 1,
        speedY: Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.6 + 0.4,
        hue: Math.random() * 30 + 15, // 15-45 (naranja a amarillo)
        life: 0,
        maxLife,
      };
    };

    initParticles();

    // Loop de animación
    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      particlesRef.current.forEach((particle, index) => {
        // Actualizar posición
        particle.y -= particle.speedY;
        particle.x += particle.speedX + Math.sin(particle.y * 0.01) * 0.3;
        particle.life++;

        // Calcular opacidad basada en vida
        const lifeProgress = particle.life / particle.maxLife;
        const currentOpacity = particle.opacity * (1 - lifeProgress);

        // Dibujar partícula con glow
        ctx.save();
        ctx.globalAlpha = currentOpacity;
        
        // Glow effect
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size * 3
        );
        gradient.addColorStop(0, `hsla(${particle.hue}, 100%, 60%, ${currentOpacity})`);
        gradient.addColorStop(0.5, `hsla(${particle.hue}, 100%, 50%, ${currentOpacity * 0.5})`);
        gradient.addColorStop(1, `hsla(${particle.hue}, 100%, 40%, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fill();

        // Centro brillante
        ctx.fillStyle = `hsla(${particle.hue}, 100%, 70%, ${currentOpacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Resetear partícula si sale del canvas o termina su vida
        if (particle.y < -50 || particle.life >= particle.maxLife) {
          particlesRef.current[index] = createParticle(canvas);
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particleCount]);

  return (
    <canvas
      ref={canvasRef}
      className={cn('w-full h-full', className)}
      aria-hidden="true"
    />
  );
}