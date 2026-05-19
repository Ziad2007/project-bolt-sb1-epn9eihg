import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { supabase, type WishlistItem, type Product } from '../lib/supabase';

interface WishlistContextType {
  items: WishlistItem[];
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (product: Product) => Promise<void>;
  loading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

function getSessionId(): string {
  let id = localStorage.getItem('veloura_session_id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('veloura_session_id', id);
  }
  return id;
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(false);
  const sessionId = getSessionId();

  const fetchWishlist = useCallback(async () => {
    const { data } = await supabase
      .from('wishlist_items')
      .select('*, products(*)')
      .eq('session_id', sessionId);
    if (data) setItems(data as WishlistItem[]);
  }, [sessionId]);

  useEffect(() => { fetchWishlist(); }, [fetchWishlist]);

  const isInWishlist = useCallback((productId: string) => {
    return items.some(i => i.product_id === productId);
  }, [items]);

  const toggleWishlist = useCallback(async (product: Product) => {
    setLoading(true);
    const existing = items.find(i => i.product_id === product.id);
    if (existing) {
      await supabase.from('wishlist_items').delete().eq('id', existing.id);
    } else {
      await supabase.from('wishlist_items').insert({
        session_id: sessionId,
        product_id: product.id,
      });
    }
    await fetchWishlist();
    setLoading(false);
  }, [items, sessionId, fetchWishlist]);

  return (
    <WishlistContext.Provider value={{ items, isInWishlist, toggleWishlist, loading }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
