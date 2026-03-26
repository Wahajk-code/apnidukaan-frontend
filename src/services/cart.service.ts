import type { Cart } from "@/domain/cart/types";
import { products } from "@/mocks/data/products";
import { withMockLatency } from "@/lib/api/mock-server";

export const cartService = {
  getCart: () =>
    withMockLatency<Cart>(() => {
      const initialItems = [
        { productId: products[0].id, product: products[0], quantity: 1 },
        { productId: products[2].id, product: products[2], quantity: 1 }
      ];

      return {
        items: initialItems,
        subtotal: initialItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
        totalItems: initialItems.reduce((sum, item) => sum + item.quantity, 0)
      };
    })
};
