import type { CheckoutPayload } from "@/domain/cart/types";

export interface OrderItem {
  productId: string;
  title: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: "pending" | "confirmed" | "packed" | "delivered";
  buyerName: string;
  storeName: string;
  total: number;
  createdAt: string;
  items: OrderItem[];
  checkout: CheckoutPayload;
}
