import type { CheckoutPayload } from "@/domain/cart/types";
import { orders } from "@/mocks/data/orders";
import { withMockLatency } from "@/lib/api/mock-server";

export const orderService = {
  getOrders: () => withMockLatency(() => orders),
  getOrderById: (orderId: string) =>
    withMockLatency(() => orders.find((item) => item.id === orderId) ?? orders[0]),
  createOrder: (payload: CheckoutPayload) =>
    withMockLatency(() => ({
      ...orders[0],
      id: `order-${Date.now()}`,
      orderNumber: `AD-${Math.floor(Math.random() * 9000 + 1000)}`,
      checkout: payload
    }))
};
