'use client';

import { QRCodeSVG } from 'qrcode.react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils/cn';

interface EmberQRProps {
  value: string;
  size?: number;
  label?: string;
  className?: string;
}

export function EmberQR({ value, size = 200, label, className }: EmberQRProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Colores según tema
  const isDark = mounted && theme === 'dark';
  
  const bgColor = isDark ? '#1A1A1A' : '#F5F0E8'; // charcoal-dark / limestone-light
  const fgColor = isDark ? '#FF8C42' : '#E85D04'; // ember-core / fire-orange
  const logoColor = isDark ? '#FFBA08' : '#DC2F02'; // flame-glow / fire-red

  if (!mounted) {
    // Evitar hydration mismatch
    return (
      <div 
        className={cn('rounded-2xl flex items-center justify-center', className)}
        style={{ width: size, height: size, backgroundColor: '#F5F0E8' }}
      >
        <div className="w-16 h-16 rounded-full bg-fire-orange/20 animate-pulse" />
      </div>
    );
  }

  return (
    <div className={cn('relative', className)}>
      {/* Contenedor con glow effect */}
      <div 
        className="relative p-6 rounded-2xl transition-all duration-500"
        style={{
          backgroundColor: bgColor,
          boxShadow: isDark 
            ? '0 0 40px rgba(255, 140, 66, 0.3), inset 0 0 20px rgba(255, 140, 66, 0.1)'
            : '0 0 40px rgba(232, 93, 4, 0.2), inset 0 0 20px rgba(232, 93, 4, 0.05)',
        }}
      >
        {/* QR Code */}
        <QRCodeSVG
          value={value}
          size={size - 48}
          level="H"
          includeMargin={false}
          bgColor={bgColor}
          fgColor={fgColor}
          imageSettings={{
            src: '/images/logos/sns-grills-logo.png',
            height: (size - 48) * 0.2,
            width: (size - 48) * 0.2,
            excavate: true,
          }}
        />

        {/* Decoración de esquinas (marcos de brasa) */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 rounded-tl-lg" style={{ borderColor: logoColor }} />
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 rounded-tr-lg" style={{ borderColor: logoColor }} />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 rounded-bl-lg" style={{ borderColor: logoColor }} />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 rounded-br-lg" style={{ borderColor: logoColor }} />
      </div>

      {/* Label inferior */}
      {label && (
        <div className="mt-4 text-center">
          <p className="font-oswald text-xs font-semibold uppercase tracking-widest" style={{ color: fgColor }}>
            {label}
          </p>
        </div>
      )}
    </div>
  );
}