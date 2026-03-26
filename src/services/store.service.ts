import { products } from "@/mocks/data/products";
import { stores } from "@/mocks/data/stores";
import { withMockLatency } from "@/lib/api/mock-server";

export const storeService = {
  getStoreBySlug: (slug: string) =>
    withMockLatency(() => {
      const store = stores.find((item) => item.slug === slug) ?? stores[0];
      return {
        store,
        products: products.filter((item) => item.storeId === store.id)
      };
    }),
  getStoreThemes: () =>
    withMockLatency(() => ["gallery", "catalog", "minimal", "editorial", "spotlight"] as const)
};
