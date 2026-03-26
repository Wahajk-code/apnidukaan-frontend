import { stores } from "@/mocks/data/stores";
import { products } from "@/mocks/data/products";
import { withMockLatency } from "@/lib/api/mock-server";

export const sellerService = {
  getDashboardSummary: () =>
    withMockLatency(() => ({
      revenue: 128400,
      activeListings: products.length,
      openOrders: 7,
      conversion: 18
    })),
  getStorePreview: () =>
    withMockLatency(() => ({
      store: stores[0],
      products: products.slice(0, 2)
    }))
};
