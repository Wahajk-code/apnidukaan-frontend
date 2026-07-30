import type { Cart } from "@/domain/cart/types";
import { apiFetch } from "@/lib/api/http";
import { mapProduct, type RawProduct } from "@/services/product.service";

interface RawCartItem {
  productId: string;
  qty: number;
  product: RawProduct;
}

interface RawCart {
  items: RawCartItem[];
  subtotal: string | number;
  totalItems: number;
}

const mapCart = (raw: RawCart): Cart => ({
  items: raw.items.map((item) => ({
    productId: item.productId,
    quantity: item.qty,
    product: mapProduct(item.product)
  })),
  subtotal: raw.items.reduce((sum, item) => sum + Number(item.product.price) * item.qty, 0),
  totalItems: raw.items.reduce((sum, item) => sum + item.qty, 0)
});

/** Server-backed cart for logged-in buyers. Cart is scoped to a single store at a time. */
export const cartService = {
  getCart: async (storeId: string) => mapCart(await apiFetch<RawCart>(`/cart?storeId=${storeId}`)),
  addItem: async (storeId: string, productId: string, qty: number) =>
    mapCart(await apiFetch<RawCart>("/cart/items", { method: "POST", body: { storeId, productId, qty } })),
  updateItem: async (storeId: string, productId: string, qty: number) =>
    mapCart(
      await apiFetch<RawCart>(`/cart/items/${productId}?storeId=${storeId}`, {
        method: "PATCH",
        body: { qty }
      })
    ),
  removeItem: async (storeId: string, productId: string) =>
    mapCart(await apiFetch<RawCart>(`/cart/items/${productId}?storeId=${storeId}`, { method: "DELETE" })),
  mergeGuestCart: async (storeId: string, items: { productId: string; qty: number }[]) =>
    mapCart(await apiFetch<RawCart>("/cart/merge", { method: "POST", body: { storeId, items } }))
};
