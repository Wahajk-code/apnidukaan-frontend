"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import type { Cart, CartItem } from "@/domain/cart/types";
import type { Product } from "@/domain/product/types";
import { cartService } from "@/services/cart.service";

const CART_KEY = "apni_cart";

interface CartContextValue {
  cart: Cart;
  addItem: (product: Product, quantity?: number) => void;
  updateItem: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const emptyCart: Cart = { items: [], subtotal: 0, totalItems: 0 };
const CartContext = createContext<CartContextValue | null>(null);

const toCart = (items: CartItem[]): Cart => ({
  items,
  subtotal: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  totalItems: items.reduce((sum, item) => sum + item.quantity, 0)
});

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<Cart>(emptyCart);

  useEffect(() => {
    const boot = async () => {
      const stored = localStorage.getItem(CART_KEY);

      if (stored) {
        setCart(JSON.parse(stored) as Cart);
        return;
      }

      const nextCart = await cartService.getCart();
      setCart(nextCart);
      localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
    };

    void boot();
  }, []);

  const persist = (nextCart: Cart) => {
    setCart(nextCart);
    localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
  };

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      addItem: (product, quantity = 1) => {
        const existing = cart.items.find((item) => item.productId === product.id);
        const items = existing
          ? cart.items.map((item) =>
              item.productId === product.id
                ? {
                    ...item,
                    quantity: Math.min(item.quantity + quantity, product.stock)
                  }
                : item
            )
          : [...cart.items, { productId: product.id, product, quantity: Math.min(quantity, product.stock) }];

        persist(toCart(items));
      },
      updateItem: (productId, quantity) => {
        persist(
          toCart(
            cart.items
              .map((item) => (item.productId === productId ? { ...item, quantity } : item))
              .filter((item) => item.quantity > 0)
          )
        );
      },
      removeItem: (productId) => {
        persist(toCart(cart.items.filter((item) => item.productId !== productId)));
      },
      clearCart: () => persist(emptyCart)
    }),
    [cart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCartStore = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCartStore must be used within CartProvider");
  }

  return context;
};
