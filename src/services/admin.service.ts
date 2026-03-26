import { orders } from "@/mocks/data/orders";
import { products } from "@/mocks/data/products";
import { stores } from "@/mocks/data/stores";
import { withMockLatency } from "@/lib/api/mock-server";

export const adminService = {
  getDashboard: () =>
    withMockLatency(() => ({
      pendingSellers: stores.length,
      flaggedProducts: 1,
      liveOrders: orders.length
    })),
  getPendingSellers: () => withMockLatency(() => stores),
  getFlaggedProducts: () => withMockLatency(() => products.slice(0, 2)),
  getOrders: () => withMockLatency(() => orders)
};
