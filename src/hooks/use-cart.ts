"use client";

import { useCartStore } from "@/providers/cart-provider";

export const useCart = () => useCartStore();
