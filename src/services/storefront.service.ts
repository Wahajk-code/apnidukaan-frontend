import type { Store, StoreLayoutConfig, StoreThemeConfig } from "@/domain/store/types";
import { apiFetch } from "@/lib/api/http";
import { mapStore } from "@/services/store.service";

export interface CreateStorePayload {
  handle: string;
  name: string;
  description?: string;
  shippingFee?: number;
}

export interface UpdateStorePayload {
  name?: string;
  description?: string;
  shippingFee?: number;
}

interface RawStore {
  id: string;
  ownerUserId: string;
  handle: string;
  name: string;
  description: string | null;
  status: Store["status"];
  shippingFee: string | number;
  publishedAt: string | null;
  layoutConfig: StoreLayoutConfig;
  themeConfig: StoreThemeConfig;
}

/** Seller-facing management of the seller's own store. */
export const myStoreService = {
  getMine: async () => mapStore(await apiFetch<RawStore>("/stores/mine")),
  create: async (payload: CreateStorePayload) =>
    mapStore(await apiFetch<RawStore>("/stores", { method: "POST", body: payload })),
  update: async (storeId: string, payload: UpdateStorePayload) =>
    mapStore(await apiFetch<RawStore>(`/stores/${storeId}`, { method: "PATCH", body: payload })),
  updateHandle: async (storeId: string, handle: string) =>
    mapStore(await apiFetch<RawStore>(`/stores/${storeId}/handle`, { method: "PATCH", body: { handle } })),
  updateLayout: async (storeId: string, layout: StoreLayoutConfig) =>
    mapStore(await apiFetch<RawStore>(`/stores/${storeId}/layout`, { method: "PATCH", body: layout })),
  updateTheme: async (storeId: string, theme: StoreThemeConfig) =>
    mapStore(await apiFetch<RawStore>(`/stores/${storeId}/theme`, { method: "PATCH", body: theme })),
  publish: async (storeId: string) => mapStore(await apiFetch<RawStore>(`/stores/${storeId}/publish`, { method: "POST" })),
  unpublish: async (storeId: string) =>
    mapStore(await apiFetch<RawStore>(`/stores/${storeId}/unpublish`, { method: "POST" }))
};
