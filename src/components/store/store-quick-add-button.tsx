"use client";

import type { Product } from "@/domain/product/types";
import { useCart } from "@/hooks/use-cart";
import { AppIcon } from "@/components/layout/icon";

export const StoreQuickAddButton = ({ product }: { product: Product }) => {
  const { addItem } = useCart();

  return (
    <button
      aria-label={`Add ${product.title} to cart`}
      className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#4546d7] shadow-lg backdrop-blur-md transition-transform active:scale-90"
      onClick={() => addItem(product, 1)}
      type="button"
    >
      <AppIcon name="add_shopping_cart" />
    </button>
  );
};
