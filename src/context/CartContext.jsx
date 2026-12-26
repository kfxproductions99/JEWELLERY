import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductById } from '../data/products.js';

const STORAGE_KEY = 'jewellery-demo-cart-v1';

const CartContext = createContext(null);

function loadStoredCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = getProductById(entry?.id);
        const qty = Math.max(1, Math.min(99, Number(entry?.qty) || 1));
        return product ? { product, qty } : null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadStoredCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const compact = items.map(({ product, qty }) => ({ id: product.id, qty }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }, [items]);

  const addItem = useCallback((product, qty = 1) => {
    if (!product) return;
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id);
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, qty: Math.min(99, entry.qty + qty) } : entry
        );
      }
      return [...prev, { product, qty: Math.max(1, qty) }];
    });
  }, []);

  const updateQty = useCallback((productId, delta) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId ? { ...entry, qty: entry.qty + delta } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const totalCount = useMemo(
    () => items.reduce((sum, entry) => sum + entry.qty, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      openCart,
      closeCart,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      totalCount,
      subtotal,
    }),
    [items, isOpen, openCart, closeCart, addItem, updateQty, removeItem, clearCart, totalCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
