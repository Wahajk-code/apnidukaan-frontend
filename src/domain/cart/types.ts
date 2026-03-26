import type { Product } from "@/domain/product/types";

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  totalItems: number;
}

export interface CheckoutPayload {
  name: string;
  phone: string;
  campusLocation: string;
  paymentMethod: "cod" | "bank-transfer" | "easypaisa" | "jazzcash";
}
