import type { OrderStatus, PaymentMethod } from "@/domain/order/types";
import type { Store, StoreStatus } from "@/domain/store/types";
import { apiFetch } from "@/lib/api/http";
import { mapStore } from "@/services/store.service";
import { toNumber } from "@/lib/api/decimal";

interface RawStoreShape {
  id: string;
  ownerUserId: string;
  handle: string;
  name: string;
  description: string | null;
  status: StoreStatus;
  shippingFee: string | number;
  publishedAt: string | null;
  layoutConfig: Store["layoutConfig"];
  themeConfig: Store["themeConfig"];
}

export interface AdminOrderItem {
  id: string;
  productId: string;
  qty: number;
  unitPrice: number;
}

export interface AdminOrder {
  id: string;
  storeId: string;
  store: { name: string; handle: string };
  status: OrderStatus;
  total: number;
  paymentMethod: PaymentMethod;
  createdAt: string;
  items: AdminOrderItem[];
}

interface RawAdminOrder extends Omit<AdminOrder, "total" | "items"> {
  total: string | number;
  items: { id: string; productId: string; qty: number; unitPrice: string | number }[];
}

export const adminService = {
  getStores: async () => {
    const raw = await apiFetch<RawStoreShape[]>("/admin/stores");
    return raw.map(mapStore);
  },
  updateStoreStatus: async (storeId: string, status: StoreStatus) =>
    mapStore(await apiFetch<RawStoreShape>(`/admin/stores/${storeId}/status`, { method: "PATCH", body: { status } })),
  getOrders: async () => {
    const raw = await apiFetch<RawAdminOrder[]>("/admin/orders");
    return raw.map(
      (order): AdminOrder => ({
        ...order,
        total: toNumber(order.total),
        items: order.items.map((item) => ({ ...item, unitPrice: toNumber(item.unitPrice) }))
      })
    );
  }
};
