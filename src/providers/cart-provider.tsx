"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import type { Cart, CartItem } from "@/domain/cart/types";
import type { Product } from "@/domain/product/types";
import { cartService } from "@/services/cart.service";
import { useAuth } from "@/hooks/use-auth";

const CART_KEY = "apni_cart";

interface StoredGuestCart {
  storeId: string;
  items: CartItem[];
}

interface CartContextValue {
  cart: Cart;
  storeId: string | null;
  addItem: (storeId: string, product: Product, quantity?: number) => Promise<void>;
  updateItem: (productId: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => void;
}

const emptyCart: Cart = { items: [], subtotal: 0, totalItems: 0 };
const CartContext = createContext<CartContextValue | null>(null);

const toCart = (items: CartItem[]): Cart => ({
  items,
  subtotal: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  totalItems: items.reduce((sum, item) => sum + item.quantity, 0)
});

const readGuestCart = (): StoredGuestCart | null => {
  const stored = localStorage.getItem(CART_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as StoredGuestCart;
  } catch {
    return null;
  }
};

// Cart is single-store per the MVP brief: switching stores starts a fresh cart.
export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const { session, isLoading: isAuthLoading } = useAuth();
  const [cart, setCart] = useState<Cart>(emptyCart);
  const [storeId, setStoreId] = useState<string | null>(null);

  useEffect(() => {
    const guest = readGuestCart();
    if (guest) {
      setStoreId(guest.storeId);
      setCart(toCart(guest.items));
    }
  }, []);

  useEffect(() => {
    if (isAuthLoading || !session.isAuthenticated) return;
    const guest = readGuestCart();
    if (!guest || !guest.items.length) return;

    void cartService
      .mergeGuestCart(
        guest.storeId,
        guest.items.map((item) => ({ productId: item.productId, qty: item.quantity }))
      )
      .then((merged) => {
        localStorage.removeItem(CART_KEY);
        setStoreId(guest.storeId);
        setCart(merged);
      });
  }, [isAuthLoading, session.isAuthenticated]);

  const persistGuest = (nextStoreId: string, items: CartItem[]) => {
    setStoreId(nextStoreId);
    setCart(toCart(items));
    localStorage.setItem(CART_KEY, JSON.stringify({ storeId: nextStoreId, items } satisfies StoredGuestCart));
  };

  const value = useMemo<CartContextValue>(() => {
    const removeItemImpl = async (productId: string) => {
      if (!storeId) return;
      if (session.isAuthenticated) {
        setCart(await cartService.removeItem(storeId, productId));
        return;
      }
      persistGuest(
        storeId,
        cart.items.filter((item) => item.productId !== productId)
      );
    };

    const updateItemImpl = async (productId: string, quantity: number) => {
      if (!storeId) return;
      if (quantity <= 0) {
        await removeItemImpl(productId);
        return;
      }
      if (session.isAuthenticated) {
        setCart(await cartService.updateItem(storeId, productId, quantity));
        return;
      }
      persistGuest(
        storeId,
        cart.items.map((item) => (item.productId === productId ? { ...item, quantity } : item))
      );
    };

    return {
      cart,
      storeId,
      addItem: async (nextStoreId, product, quantity = 1) => {
        if (session.isAuthenticated) {
          setCart(await cartService.addItem(nextStoreId, product.id, quantity));
          setStoreId(nextStoreId);
          return;
        }

        const items = storeId === nextStoreId ? cart.items : [];
        const existing = items.find((item) => item.productId === product.id);
        const nextItems = existing
          ? items.map((item) =>
              item.productId === product.id
                ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
                : item
            )
          : [...items, { productId: product.id, product, quantity: Math.min(quantity, product.stock) }];

        persistGuest(nextStoreId, nextItems);
      },
      updateItem: updateItemImpl,
      removeItem: removeItemImpl,
      clearCart: () => {
        setCart(emptyCart);
        localStorage.removeItem(CART_KEY);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart, storeId, session.isAuthenticated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCartStore = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCartStore must be used within CartProvider");
  }

  return context;
};
