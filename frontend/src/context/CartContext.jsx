import React, { createContext, useContext, useEffect, useState } from 'react';
import API from '../services/api';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();
const LOCAL_KEY = 'guest_cart_v1';

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  // on mount / user change: load either guest or server cart and merge guest -> server on login (single-call)
  useEffect(() => {
    const loadAndMerge = async () => {
      setLoading(true);
      try {
        if (!user) {
          const raw = localStorage.getItem(LOCAL_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          setCart({ items: parsed });
          setLoading(false);
          return;
        }

        // user logged in -> merge guest cart atomically
        const guestRaw = localStorage.getItem(LOCAL_KEY);
        const guest = guestRaw ? JSON.parse(guestRaw) : [];

        if (guest.length) {
          try {
            // call merge endpoint that atomically merges guest items on server
            await API.post('/cart/merge', { items: guest });
            // clear guest local cart (idempotent)
            localStorage.removeItem(LOCAL_KEY);
          } catch (mergeErr) {
            console.error('Cart merge failed:', mergeErr?.response?.data || mergeErr);
            // continue to fetch server cart even if merge failed
          }
        }

        // fetch server cart
        try {
          const server = await API.get('/cart');
          setCart(server.data);
        } catch (e) {
          setCart({ items: [] });
        }
      } catch (err) {
        console.error('Cart load error:', err);
        setCart({ items: [] });
      } finally {
        setLoading(false);
      }
    };

    loadAndMerge();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const addToCart = async ({ productId, size, qty = 1, name, price }) => {
    if (user) {
      const res = await API.post('/cart/add', { productId, size, qty });
      setCart(res.data);
    } else {
      const raw = localStorage.getItem(LOCAL_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      const idx = arr.findIndex(a => a.productId === productId && a.size === size);
      if (idx > -1) arr[idx].qty = Number(arr[idx].qty) + Number(qty);
      else arr.push({ productId, name, size, price, qty: Number(qty) });
      localStorage.setItem(LOCAL_KEY, JSON.stringify(arr));
      setCart({ items: arr });
    }
  };

  const updateItem = async ({ itemId, qty }) => {
    if (user) {
      const res = await API.put('/cart/update', { itemId, qty });
      setCart(res.data);
    } else {
      const raw = localStorage.getItem(LOCAL_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      const idx = arr.findIndex(a => a.productId === itemId || a.itemId === itemId);
      if (idx > -1) arr[idx].qty = Number(qty);
      localStorage.setItem(LOCAL_KEY, JSON.stringify(arr));
      setCart({ items: arr });
    }
  };

  const removeItem = async (itemId) => {
    if (user) {
      const res = await API.delete(`/cart/remove/${itemId}`);
      setCart(res.data);
    } else {
      const raw = localStorage.getItem(LOCAL_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      const filtered = arr.filter(a => a.productId !== itemId && a.itemId !== itemId);
      localStorage.setItem(LOCAL_KEY, JSON.stringify(filtered));
      setCart({ items: filtered });
    }
  };

  return (
    <CartContext.Provider value={{ cart, loading, addToCart, updateItem, removeItem }}>
      {children}
    </CartContext.Provider>
  );
};
