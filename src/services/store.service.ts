import type { Store, StoreLayoutConfig, StoreThemeConfig } from "@/domain/store/types";
import { apiFetch } from "@/lib/api/http";
import { toNumber } from "@/lib/api/decimal";
import { productService } from "@/services/product.service";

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

export const mapStore = (raw: RawStore): Store => ({
  ...raw,
  shippingFee: toNumber(raw.shippingFee)
});

/** Public, buyer-facing storefront lookups — no auth required. */
export const storeService = {
  getStoreBySlug: async (slug: string) => {
    const store = mapStore(await apiFetch<RawStore>(`/stores/by-handle/${slug}`));
    const products = await productService.getPublicProducts(store.id);
    return { store, products };
  },
  checkHandleAvailability: (handle: string) =>
    apiFetch<{ available: boolean; reason?: "reserved" | "taken" | "invalid" }>(
      `/stores/handle-availability?handle=${encodeURIComponent(handle)}`
    )
};
