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

export interface CheckoutAddress {
  fullName: string;
  phone: string;
  email?: string;
  addressLine: string;
  city?: string;
}

export interface CheckoutPayload {
  storeId: string;
  items: { productId: string; qty: number }[];
  address: CheckoutAddress;
  paymentMethod: "cod" | "bank_transfer";
  paymentProofUrl?: string;
}
