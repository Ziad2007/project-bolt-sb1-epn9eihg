import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { supabase, type CartItem, type Product } from '../lib/supabase';

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (product: Product, size: string, color: string, quantity?: number) => Promise<void>;
  removeFromCart: (id: string) => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  totalItems: number;
  totalPrice: number;
  loading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function getSessionId(): string {
  let id = localStorage.getItem('veloura_session_id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('veloura_session_id', id);
  }
  return id;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const sessionId = getSessionId();

  const fetchCart = useCallback(async () => {
    const { data } = await supabase
      .from('cart_items')
      .select('*, products(*)')
      .eq('session_id', sessionId);
    if (data) setItems(data as CartItem[]);
  }, [sessionId]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = useCallback(async (product: Product, size: string, color: string, quantity = 1) => {
    setLoading(true);
    const existing = items.find(i => i.product_id === product.id && i.size === size && i.color === color);
    if (existing) {
      await supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + quantity })
        .eq('id', existing.id);
    } else {
      await supabase.from('cart_items').insert({
        session_id: sessionId,
        product_id: product.id,
        size,
        color,
        quantity,
      });
    }
    await fetchCart();
    setIsOpen(true);
    setLoading(false);
  }, [items, sessionId, fetchCart]);

  const removeFromCart = useCallback(async (id: string) => {
    await supabase.from('cart_items').delete().eq('id', id);
    await fetchCart();
  }, [fetchCart]);

  const updateQuantity = useCallback(async (id: string, quantity: number) => {
    if (quantity <= 0) {
      await supabase.from('cart_items').delete().eq('id', id);
    } else {
      await supabase.from('cart_items').update({ quantity }).eq('id', id);
    }
    await fetchCart();
  }, [fetchCart]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + (i.products?.price ?? 0) * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, isOpen, openCart: () => setIsOpen(true), closeCart: () => setIsOpen(false),
      toggleCart: () => setIsOpen(v => !v), addToCart, removeFromCart, updateQuantity,
      totalItems, totalPrice, loading,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
