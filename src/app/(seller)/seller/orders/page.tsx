import { DataList } from "@/components/dashboard/placeholder-sections";
import { orders } from "@/mocks/data/orders";

export default function SellerOrdersPage() {
  return (
    <DataList
      rows={orders.map((order) => ({
        title: order.orderNumber,
        subtitle: `${order.buyerName} · ${order.checkout.campusLocation}`,
        status: order.status
      }))}
    />
  );
}
