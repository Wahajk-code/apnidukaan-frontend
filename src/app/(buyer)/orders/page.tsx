import { Card, StatusPill } from "@/components/ui/primitives";
import { orders } from "@/mocks/data/orders";
import { formatCurrency } from "@/lib/utils/format-currency";

export default function OrdersPage() {
  return (
    <div className="grid gap-6">
      <Card className="bg-[linear-gradient(160deg,rgba(255,255,255,0.98),rgba(244,238,255,0.95))]">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Orders</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">A calmer way to review every purchase.</h1>
      </Card>

      <div className="grid gap-4">
        {orders.map((order) => (
          <Card className="bg-white" key={order.id}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink-soft">{order.orderNumber}</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">{order.storeName}</h2>
                <p className="mt-2 text-sm text-ink-soft">
                  {order.buyerName} · {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 md:items-end">
                <StatusPill status={order.status} />
                <p className="text-xl font-extrabold">{formatCurrency(order.total)}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {order.items.map((item) => (
                <div className="flex items-center justify-between rounded-[20px] bg-surface-low/80 px-4 py-3 text-sm" key={item.productId}>
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <span className="font-semibold">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
