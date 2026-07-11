// components/shared/VirtualAssistant.tsx
'use client';

import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, ShoppingBag, ExternalLink } from 'lucide-react';
import { create } from 'zustand';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

// ============================================
// 🗄️ STORE GLOBAL DEL CHAT
// ============================================

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actions?: { type: 'SHOW_PRODUCTS' | 'SEND_LINK'; payload?: string }[];
  timestamp: Date;
}

interface ChatStore {
  isOpen: boolean;
  messages: Message[];
  isTyping: boolean;
  sessionId: string;
  toggle: () => void;
  addMessage: (msg: Message) => void;
  setTyping: (v: boolean) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  isOpen: false,
  messages: [
    {
      id: 'welcome',
      role: 'assistant',
      content: '¡Qué tal, maestro! 🔥 Soy Sir-Loin, tu compadre asador. ¿En qué te puedo ayudar hoy?',
      timestamp: new Date(),
    },
  ],
  isTyping: false,
  sessionId: typeof window !== 'undefined' 
    ? localStorage.getItem('sns_session_id') || crypto.randomUUID() 
    : 'temp-id',
  
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
  setTyping: (v) => set({ isTyping: v }),
}));

// Persistir sessionId
if (typeof window !== 'undefined' && !localStorage.getItem('sns_session_id')) {
  localStorage.setItem('sns_session_id', crypto.randomUUID());
}

// ============================================
// 🎨 COMPONENTE PRINCIPAL
// ============================================

export function VirtualAssistant() {
  const { isOpen, messages, isTyping, sessionId, addMessage, setTyping } = useChatStore();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll al final
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    addMessage(userMsg);
    setInput('');
    setTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.content, sessionId }),
      });

      const data = await res.json();

      if (res.ok) {
        addMessage({
          id: crypto.randomUUID(),
          role: 'assistant',
          content: data.text,
          actions: data.actions,
          timestamp: new Date(),
        });
      } else {
        addMessage({
          id: crypto.randomUUID(),
          role: 'assistant',
          content: 'Uy, se me apagó la brasa un momento. ¿Me repites la pregunta, jefe? 🔥',
          timestamp: new Date(),
        });
      }
    } catch {
      addMessage({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Hubo un problema de conexión. Intenta de nuevo en unos segundos.',
        timestamp: new Date(),
      });
    } finally {
      setTyping(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 100, scale: 0.9 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-24 right-6 z-50 flex h-[60vh] w-[90vw] max-w-md flex-col overflow-hidden rounded-2xl border border-limestone-dark/30 bg-limestone-light shadow-2xl shadow-fire-orange/20 dark:border-charcoal-light/30 dark:bg-charcoal-dark md:bottom-32 md:right-8 md:h-[70vh]"
        >
          {/* ─── HEADER ─── */}
          <div className="flex items-center gap-3 border-b border-limestone-dark/30 bg-gradient-to-r from-fire-orange to-fire-red px-5 py-4 dark:border-charcoal-light/30">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-oswald text-lg font-bold uppercase tracking-wide text-white">
                Sir-Loin
              </h3>
              <p className="font-inter text-xs text-white/80">Tu Grillmaster Virtual</p>
            </div>
          </div>

          {/* ─── MESSAGES AREA ─── */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex w-full',
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                <div
                  className={cn(
                    'max-w-[85%] rounded-2xl px-4 py-3 font-inter text-sm leading-relaxed',
                    msg.role === 'user'
                      ? 'bg-fire-orange text-white rounded-br-none'
                      : 'bg-limestone-medium dark:bg-charcoal-light text-charcoal-dark dark:text-limestone-medium rounded-bl-none border border-limestone-dark/20 dark:border-charcoal-light/20'
                  )}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  
                  {/* RENDERIZAR ACCIONES INLINE */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.actions.map((action, idx) => {
                        if (action.type === 'SHOW_PRODUCTS') {
                          return (
                            <Link
                              key={idx}
                              href={`/catalogo?category=${action.payload || 'all'}`}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-fire-orange/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-fire-orange transition-colors hover:bg-fire-orange hover:text-white dark:bg-fire-orange/20"
                            >
                              <ShoppingBag size={14} />
                              Ver {action.payload === 'all' ? 'Catálogo' : action.payload}
                            </Link>
                          );
                        }
                        if (action.type === 'SEND_LINK') {
                          return (
                            <Link
                              key={idx}
                              href={action.payload || '/'}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-earth-clay/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-earth-clay transition-colors hover:bg-earth-clay hover:text-white dark:bg-earth-clay/20 dark:text-earth-sand"
                            >
                              <ExternalLink size={14} />
                              Abrir Enlace
                            </Link>
                          );
                        }
                        return null;
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Indicador de escritura */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-none border border-limestone-dark/20 bg-limestone-medium px-4 py-3 dark:border-charcoal-light/20 dark:bg-charcoal-light">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-fire-orange [animation-delay:0ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-fire-orange [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-fire-orange [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ─── INPUT AREA ─── */}
          <form onSubmit={handleSubmit} className="border-t border-limestone-dark/30 bg-limestone-light p-3 dark:border-charcoal-light/30 dark:bg-charcoal-dark">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pregúntale a Sir-Loin..."
                disabled={isTyping}
                className="flex-1 rounded-xl border border-limestone-dark/50 bg-white px-4 py-3 font-inter text-sm text-charcoal-dark placeholder:text-earth-stone focus:border-fire-orange focus:outline-none focus:ring-1 focus:ring-fire-orange disabled:opacity-50 dark:border-charcoal-light/50 dark:bg-charcoal-light dark:text-limestone-light dark:placeholder:text-limestone-dark"
              />
              <Button
                type="submit"
                variant="primary"
                size="icon"
                disabled={!input.trim() || isTyping}
                className="shrink-0 rounded-xl"
              >
                <Send size={18} />
              </Button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}