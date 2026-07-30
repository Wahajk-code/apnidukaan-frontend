import type { Product } from "@/domain/product/types";
import type { CheckoutAddress } from "@/domain/cart/types";

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
export type PaymentMethod = "cod" | "bank_transfer";

export interface OrderItem {
  id: string;
  productId: string;
  qty: number;
  unitPrice: number;
  product: Product;
}

export interface OrderStatusTimelineEntry {
  status: OrderStatus;
  reached: boolean;
}

export interface Order {
  id: string;
  buyerUserId: string | null;
  storeId: string;
  status: OrderStatus;
  subtotal: number;
  shippingFee: number;
  total: number;
  addressSnapshot: CheckoutAddress;
  paymentMethod: PaymentMethod;
  paymentProofUrl: string | null;
  paymentReceivedAt: string | null;
  createdAt: string;
  items: OrderItem[];
  timeline: OrderStatusTimelineEntry[];
}
