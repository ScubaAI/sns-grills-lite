'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Zap, ExternalLink, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartContext } from './CartProvider';
import { createInvoice } from '@/lib/btcpay/invoice';

export function CartDrawer() {
  const { cart, isOpen, setIsOpen, removeItem, updateQuantity, itemCount, total, currency, clearCart } = useCartContext();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (cart.items.length === 0) return;

    setIsCheckingOut(true);
    setCheckoutError(null);

    try {
      const productNames = cart.items.map((i) => i.name).join(', ');
      
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.items,
          total,
          currency,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Error al procesar el pago');
      }

      clearCart();
      setIsOpen(false);

      const params = new URLSearchParams({
        status: 'success',
        method: 'btc',
        amount: String(total),
        product: productNames,
      });

      window.location.href = `/confirmacion?${params.toString()}`;
    } catch (error) {
      console.error('Checkout error:', error);
      setCheckoutError(error instanceof Error ? error.message : 'Error desconocido');
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-charcoal-dark/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-limestone-light dark:bg-charcoal-dark shadow-2xl border-l border-limestone-dark/20 dark:border-charcoal-light/20 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-limestone-dark/20 dark:border-charcoal-light/20">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} className="text-fire-orange" />
                <h2 className="font-oswald text-xl font-bold text-charcoal-dark dark:text-limestone-light">
                  Tu Carrito
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-fire-orange/10 text-fire-orange text-xs font-bold">
                  {itemCount}
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-limestone-medium dark:hover:bg-charcoal-light transition-colors"
                aria-label="Cerrar carrito"
              >
                <X size={20} className="text-earth-stone" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <ShoppingBag size={48} className="text-limestone-dark mb-4" />
                  <p className="font-oswald text-lg font-bold text-charcoal-dark mb-2">
                    Carrito vacío
                  </p>
                  <p className="font-inter text-sm text-earth-stone mb-6">
                    Agrega productos para comenzar
                  </p>
                  <Button variant="primary" onClick={() => setIsOpen(false)}>
                    Ver Catálogo
                  </Button>
                </div>
              ) : (
                cart.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3 rounded-xl bg-white dark:bg-charcoal-light/50 border border-limestone-dark/20"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-limestone-medium flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-oswald text-sm font-bold text-charcoal-dark truncate">
                        {item.name}
                      </h4>
                      <p className="font-inter text-xs text-earth-stone mb-2">
                        ${item.price.toLocaleString()} {item.currency}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded-md hover:bg-limestone-medium transition-colors"
                          aria-label="Reducir cantidad"
                        >
                          <Minus size={14} className="text-earth-stone" />
                        </button>
                        <span className="font-oswald text-sm font-bold text-charcoal-dark w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded-md hover:bg-limestone-medium transition-colors"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus size={14} className="text-earth-stone" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1 rounded-md hover:bg-error/10 transition-colors ml-auto"
                          aria-label="Eliminar item"
                        >
                          <Trash2 size={14} className="text-error" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.items.length > 0 && (
              <div className="p-4 border-t border-limestone-dark/20 dark:border-charcoal-light/20 space-y-3">
                {checkoutError && (
                  <div className="p-3 rounded-xl bg-error/10 border border-error/20">
                    <p className="font-inter text-sm text-error">{checkoutError}</p>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="font-oswald text-sm font-semibold text-earth-brown uppercase tracking-wider">
                    Total
                  </span>
                  <span className="font-oswald text-2xl font-bold text-fire-red">
                    ${total.toLocaleString()} {currency}
                  </span>
                </div>

                <Button
                  variant="btc"
                  size="xl"
                  className="w-full"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  loading={isCheckingOut}
                >
                  {isCheckingOut ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Procesando...
                    </>
                  ) : (
                    <>
                      <Zap size={20} className="mr-2" fill="currentColor" />
                      Pagar con Bitcoin
                      <ExternalLink size={16} className="ml-2" />
                    </>
                  )}
                </Button>

                <button
                  onClick={clearCart}
                  className="w-full text-center font-inter text-xs text-earth-stone hover:text-error transition-colors"
                >
                  Vaciar carrito
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
