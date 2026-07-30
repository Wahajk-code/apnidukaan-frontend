"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Badge, Card, EmptyState, Spinner } from "@/components/ui/primitives";
import { APP_ROUTES } from "@/config/routes";
import type { Order } from "@/domain/order/types";
import { orderService } from "@/services/order.service";
import { formatCurrency } from "@/lib/utils/format-currency";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    void orderService.getMine().then(setOrders);
  }, []);

  if (orders === null) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <Card className="bg-[linear-gradient(160deg,rgba(255,255,255,0.98),rgba(244,238,255,0.95))]">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Orders</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">A calmer way to review every purchase.</h1>
      </Card>

      {orders.length ? (
        <div className="grid gap-4">
          {orders.map((order) => (
            <Link href={`${APP_ROUTES.orders}/${order.id}`} key={order.id}>
              <Card className="bg-white">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink-soft">{order.id.slice(0, 8)}</p>
                    <p className="mt-2 text-sm text-ink-soft">
                      {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <Badge tone={order.status === "cancelled" ? "warning" : "success"}>{order.status}</Badge>
                    <p className="text-xl font-extrabold">{formatCurrency(order.total)}</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  {order.items.map((item) => (
                    <div className="flex items-center justify-between rounded-[20px] bg-surface-low/80 px-4 py-3 text-sm" key={item.productId}>
                      <span>
                        {item.product.name} × {item.qty}
                      </span>
                      <span className="font-semibold">{formatCurrency(item.unitPrice * item.qty)}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState description="Your orders will show up here once you check out." title="No orders yet" />
      )}
    </div>
  );
}
