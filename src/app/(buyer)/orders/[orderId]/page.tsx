import { Card } from "@/components/ui/primitives";
import type { PagePropsWithParams } from "@/types/global";
import { orderService } from "@/services/order.service";
import { formatDate } from "@/lib/utils/format-date";

export default async function OrderDetailPage({ params }: PagePropsWithParams<{ orderId: string }>) {
  const { orderId } = await params;
  const order = await orderService.getOrderById(orderId);

  return (
    <Card>
      <h1 className="editorial-title text-3xl font-semibold">{order.orderNumber}</h1>
      <p className="mt-2 text-sm text-ink-soft">Placed on {formatDate(order.createdAt)}</p>
      <div className="mt-6 grid gap-3">
        {order.items.map((item) => (
          <div className="rounded-2xl bg-surface-low p-4" key={item.productId}>
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-ink-soft">Qty {item.quantity}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
