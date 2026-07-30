import type { CheckoutPayload } from "@/domain/cart/types";
import type { Order, OrderStatus } from "@/domain/order/types";
import { apiFetch } from "@/lib/api/http";
import { toNumber } from "@/lib/api/decimal";
import { mapProduct, type RawProduct } from "@/services/product.service";

interface RawOrder extends Omit<Order, "subtotal" | "shippingFee" | "total" | "items"> {
  subtotal: string | number;
  shippingFee: string | number;
  total: string | number;
  items: { id: string; productId: string; qty: number; unitPrice: string | number; product: RawProduct }[];
}

const mapOrder = (raw: RawOrder): Order => ({
  ...raw,
  subtotal: toNumber(raw.subtotal),
  shippingFee: toNumber(raw.shippingFee),
  total: toNumber(raw.total),
  items: raw.items.map((item) => ({
    id: item.id,
    productId: item.productId,
    qty: item.qty,
    unitPrice: toNumber(item.unitPrice),
    product: mapProduct(item.product)
  }))
});

/** Buyer-facing checkout and order history. Works for both guests and logged-in buyers. */
export const orderService = {
  checkout: async (payload: CheckoutPayload) => mapOrder(await apiFetch<RawOrder>("/orders/checkout", { method: "POST", body: payload })),
  getMine: async () => {
    const raw = await apiFetch<RawOrder[]>("/orders/mine");
    return raw.map(mapOrder);
  },
  getOrderById: async (orderId: string) => mapOrder(await apiFetch<RawOrder>(`/orders/${orderId}`)),
  cancel: async (orderId: string) => mapOrder(await apiFetch<RawOrder>(`/orders/${orderId}/cancel`, { method: "POST" })),
  submitPaymentProof: async (orderId: string, paymentProofUrl: string) =>
    mapOrder(await apiFetch<RawOrder>(`/orders/${orderId}/payment-proof`, { method: "POST", body: { paymentProofUrl } }))
};

/** Seller-facing order queue for their own store. */
export const sellerOrderService = {
  getForStore: async (storeId: string) => {
    const raw = await apiFetch<RawOrder[]>(`/stores/${storeId}/orders`);
    return raw.map(mapOrder);
  },
  updateStatus: async (orderId: string, status: OrderStatus) =>
    mapOrder(await apiFetch<RawOrder>(`/orders/${orderId}/status`, { method: "PATCH", body: { status } })),
  markPaymentReceived: async (orderId: string) =>
    mapOrder(await apiFetch<RawOrder>(`/orders/${orderId}/mark-payment-received`, { method: "POST" }))
};
