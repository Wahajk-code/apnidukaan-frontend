import type { Order } from "@/domain/order/types";

export const orders: Order[] = [
  {
    id: "order-1",
    orderNumber: "AD-1042",
    status: "confirmed",
    buyerName: "Hina Ahmed",
    storeName: "Studio Sadaf",
    total: 2600,
    createdAt: "2026-03-26T06:20:00.000Z",
    items: [
      { productId: "prod-1", title: "Linen Study Planner", quantity: 1, price: 1650 },
      { productId: "prod-2", title: "Color Code Marker Set", quantity: 1, price: 950 }
    ],
    checkout: {
      name: "Hina Ahmed",
      phone: "03001234567",
      campusLocation: "Girls Hostel Block C",
      paymentMethod: "cod"
    }
  }
];
