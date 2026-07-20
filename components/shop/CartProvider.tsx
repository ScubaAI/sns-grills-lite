'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { CartItem, Cart } from '@/lib/types/cart';
import { CART_STORAGE_KEY } from '@/lib/types/cart';

interface CartContextValue {
  cart: Cart;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  total: number;
  currency: string;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function createEmptyCart(): Cart {
  return {
    items: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

function loadCartFromStorage(): Cart {
  if (typeof window === 'undefined') return createEmptyCart();
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return createEmptyCart();
    const parsed = JSON.parse(raw) as Cart;
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      createdAt: parsed.createdAt ? new Date(parsed.createdAt) : new Date(),
      updatedAt: parsed.updatedAt ? new Date(parsed.updatedAt) : new Date(),
    };
  } catch {
    return createEmptyCart();
  }
}

function saveCartToStorage(cart: Cart): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    console.error('[Cart] Failed to save to localStorage');
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(loadCartFromStorage);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>) => {
    setCart((prev) => {
      const existing = prev.items.find((i) => i.id === item.id);
      const items = existing
        ? prev.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...prev.items, { ...item, quantity: 1 }];
      return { ...prev, items, updatedAt: new Date() };
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.id !== id),
      updatedAt: new Date(),
    }));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => ({
        ...prev,
        items: prev.items.filter((i) => i.id !== id),
        updatedAt: new Date(),
      }));
      return;
    }
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
      updatedAt: new Date(),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setCart(createEmptyCart());
  }, []);

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const currency = cart.items[0]?.currency || 'MXN';

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        total,
        currency,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}
