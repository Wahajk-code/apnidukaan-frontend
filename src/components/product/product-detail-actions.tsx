"use client";

import { useState } from "react";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { APP_ROUTES } from "@/config/routes";
import type { Product } from "@/domain/product/types";
import { useCart } from "@/hooks/use-cart";

export const ProductDetailActions = ({ product }: { product: Product }) => {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  return (
    <>
      <div className="mb-8 flex items-center justify-between rounded-[1rem] bg-[#f4eeff] p-4">
        <span className="font-headline text-sm font-bold text-[#5e5680]">Quantity</span>
        <div className="flex items-center gap-6 rounded-xl bg-white p-1 shadow-sm">
          <button
            aria-label="Decrease quantity"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#302950] transition-colors hover:bg-[#ece4ff]"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            type="button"
          >
            <AppIcon name="remove" />
          </button>
          <span className="font-headline text-lg font-bold">{quantity}</span>
          <button
            aria-label="Increase quantity"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#302950] transition-colors hover:bg-[#ece4ff]"
            onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))}
            type="button"
          >
            <AppIcon name="add" />
          </button>
        </div>
      </div>
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-[#faf4ff]/80 p-6 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-md gap-4">
          <button
            className="flex h-16 flex-1 items-center justify-center gap-3 rounded-full bg-gradient-to-br from-[#4546d7] to-[#9396ff] text-lg font-extrabold text-white shadow-[0_12px_32px_-4px_rgba(69,70,215,0.3)] transition-all active:scale-95"
            onClick={() => addItem(product, quantity)}
            type="button"
          >
            <AppIcon className="h-5 w-5" name="shopping_cart" />
            Add to Cart
          </button>
          <Link
            aria-label="Share product"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e1d8ff] text-[#4546d7] transition-all active:scale-95"
            href={`${APP_ROUTES.products}/${product.slug}`}
          >
            <AppIcon name="share" />
          </Link>
        </div>
      </footer>
    </>
  );
};
