// components/shared/VirtualAssistantButton.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Flame, X } from 'lucide-react';
import { useChatStore } from './VirtualAssistant';

export function VirtualAssistantButton() {
  const { isOpen, toggle } = useChatStore();

  return (
    <motion.button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-fire-orange to-fire-red text-white shadow-lg shadow-fire-orange/40 md:bottom-8 md:right-8 md:h-20 md:w-20"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={isOpen ? 'Cerrar chat' : 'Abrir Sir-Loin'}
    >
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="close"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <X size={32} strokeWidth={2.5} />
          </motion.div>
        ) : (
          <motion.div
            key="flame"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative"
          >
            <Flame size={32} strokeWidth={2.5} fill="currentColor" />
            {/* Efecto emberGlow del design system */}
            <span className="absolute inset-0 animate-[emberGlow_3s_ease-in-out_infinite] rounded-full bg-fire-orange/30 blur-md" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}