import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { cartService, wishlistService } from "../services/api.js";
import { useAuth } from "./AuthContext.jsx";

const StoreContext = createContext(null);

export const StoreProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], summary: { itemsCount: 0, subtotal: 0, shipping: 0, total: 0 } });
  const [wishlistIds, setWishlistIds] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) { setCart({ items: [], summary: { itemsCount: 0, subtotal: 0, shipping: 0, total: 0 } }); setWishlistIds([]); return; }
    try {
      const [c, w] = await Promise.all([cartService.get(), wishlistService.get()]);
      setCart(c.data);
      setWishlistIds((w.data.products || []).map((p) => p._id));
    } catch (_) {}
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  const addToCart = async (productId, qty = 1) => { setLoading(true); try { const { data } = await cartService.add(productId, qty); setCart(data); return data; } finally { setLoading(false); } };
  const updateQty = async (productId, qty) => { const { data } = await cartService.update(productId, qty); setCart(data); };
  const removeItem = async (productId) => { const { data } = await cartService.remove(productId); setCart(data); };
  const clearCart = async () => { const { data } = await cartService.clear(); setCart(data); };
  const toggleWishlist = async (productId) => { const { data } = await wishlistService.toggle(productId); setWishlistIds((ids) => data.inWishlist ? [...ids, productId] : ids.filter((id) => id !== productId)); return data; };
  const isInWishlist = (id) => wishlistIds.includes(id);

  return <StoreContext.Provider value={{ cart, setCart, refresh, addToCart, updateQty, removeItem, clearCart, toggleWishlist, isInWishlist, wishlistIds, loading }}>{children}</StoreContext.Provider>;
};

export const useStore = () => useContext(StoreContext);
