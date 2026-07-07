'use client';

import { ThemeProvider } from 'next-themes';
import { ReactNode, useEffect, useState } from 'react';

// ============================================
// 🎨 THEME PROVIDER - next-themes
// ============================================

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const [mounted, setMounted] = useState(false);

  // Evita hidratación mismatch con el tema
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="sns-theme"
      themes={['light', 'dark']}
    >
      {children}
      
      {/* 
        Portal para toasts, modales y elementos globales
        Se monta solo después de la hidratación para evitar problemas
      */}
      {mounted && <GlobalPortals />}
    </ThemeProvider>
  );
}

// ============================================
// 🌐 PORTALES GLOBALES
// ============================================

function GlobalPortals() {
  return (
    <>
      {/* Contenedor para Toasts */}
      <div 
        id="toast-portal" 
        className="fixed top-4 right-4 z-[800] flex flex-col gap-2 pointer-events-none"
        aria-live="polite"
        aria-atomic="true"
      />
      
      {/* Contenedor para Modales */}
      <div 
        id="modal-portal" 
        className="fixed inset-0 z-[500] pointer-events-none"
      />
      
      {/* Contenedor para Tooltip */}
      <div 
        id="tooltip-portal" 
        className="fixed inset-0 z-[700] pointer-events-none"
      />
    </>
  );
}
