import { DataList } from "@/components/dashboard/placeholder-sections";
import { orders } from "@/mocks/data/orders";

export default function AdminOrdersPage() {
  return (
    <DataList
      rows={orders.map((order) => ({
        title: order.orderNumber,
        subtitle: `${order.buyerName} · ${order.storeName}`,
        status: order.status
      }))}
    />
  );
}
