'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Instagram, Facebook, Youtube, Phone } from 'lucide-react'
import { useMobileMenu } from '@/lib/hooks/useMobileMenu'
import Link from 'next/link'

const menuItems = [
  { href: '/', label: 'Inicio' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/eventos', label: 'Eventos' },
  { href: '/blog', label: 'Blog' },
  { href: '/asesoria', label: 'Asesoría' },
  { href: '/nosotros', label: 'Nosotros' },
]

const socialLinks = [
  { href: 'https://instagram.com', icon: Instagram, label: 'Instagram' },
  { href: 'https://facebook.com', icon: Facebook, label: 'Facebook' },
  { href: 'https://youtube.com', icon: Youtube, label: 'YouTube' },
]

export function MobileMenu() {
  const { isOpen, close } = useMobileMenu()

  // Cerrar con tecla Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, close])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[var(--smoke-dark)] backdrop-blur-sm"
            onClick={close}
          />

          {/* Side Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ 
              type: 'spring', 
              damping: 25, 
              stiffness: 200,
              duration: 0.4 
            }}
            className="fixed right-0 top-0 z-50 h-full w-[85%] max-w-md bg-[var(--charcoal-dark)] shadow-2xl"
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[var(--earth-clay)]/20 p-6">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-oswald text-2xl font-bold uppercase tracking-wider text-[var(--fire-orange)]"
                >
                  Menú
                </motion.span>
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  onClick={close}
                  className="rounded-full p-2 text-[var(--limestone-light)] transition-colors hover:bg-[var(--fire-orange)]/10 hover:text-[var(--fire-orange)]"
                  aria-label="Cerrar menú"
                >
                  <X size={28} strokeWidth={2.5} />
                </motion.button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 overflow-y-auto px-6 py-8">
                <ul className="space-y-2">
                  {menuItems.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: 0.1 + index * 0.05,
                        ease: [0.25, 0.46, 0.45, 0.94]
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        className="group block rounded-lg px-4 py-4 transition-all duration-300 hover:bg-[var(--fire-orange)]/10"
                      >
                        <span className="font-oswald text-3xl font-semibold uppercase tracking-wide text-[var(--limestone-light)] transition-colors group-hover:text-[var(--fire-orange)]">
                          {item.label}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Footer */}
              <div className="border-t border-[var(--earth-clay)]/20 p-6">
                {/* Social Links */}
                <div className="mb-6">
                  <p className="mb-3 font-oswald text-sm font-semibold uppercase tracking-wider text-[var(--limestone-dark)]">
                    Síguenos
                  </p>
                  <div className="flex gap-3">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={social.href}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="rounded-full bg-[var(--fire-orange)]/10 p-3 text-[var(--fire-orange)] transition-all hover:bg-[var(--fire-orange)] hover:text-white"
                        aria-label={social.label}
                      >
                        <social.icon size={24} />
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <motion.a
                  href="https://wa.me/5219991234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[var(--fire-orange)] to-[var(--fire-red)] px-6 py-4 font-oswald text-lg font-bold uppercase tracking-wider text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  <Phone size={20} />
                  WhatsApp
                </motion.a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
