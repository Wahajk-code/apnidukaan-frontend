"use client";

import type { Product } from "@/domain/product/types";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { AppIcon } from "@/components/layout/icon";
import { ApiClientError } from "@/lib/api/http-error";

export const StoreQuickAddButton = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const { pushToast } = useToast();

  const handleClick = () => {
    void addItem(product.storeId, product, 1)
      .then(() => pushToast({ title: "Added to cart", description: product.name, tone: "success" }))
      .catch((err: unknown) => {
        pushToast({
          title: "Couldn't add to cart",
          description: err instanceof ApiClientError ? err.message : "Please try again.",
          tone: "destructive"
        });
      });
  };

  return (
    <button
      aria-label={`Add ${product.name} to cart`}
      className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#4546d7] shadow-lg backdrop-blur-md transition-transform active:scale-90"
      onClick={handleClick}
      type="button"
    >
      <AppIcon name="add_shopping_cart" />
    </button>
  );
};
