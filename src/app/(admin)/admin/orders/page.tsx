"use client";

import { useEffect, useState } from "react";

import { Badge, Card, Spinner } from "@/components/ui/primitives";
import type { AdminOrder } from "@/services/admin.service";
import { adminService } from "@/services/admin.service";
import { formatCurrency } from "@/lib/utils/format-currency";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[] | null>(null);

  useEffect(() => {
    void adminService.getOrders().then(setOrders);
  }, []);

  if (orders === null) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {orders.map((order) => (
        <Card className="flex items-center justify-between gap-3 bg-white" key={order.id}>
          <div>
            <p className="font-semibold">{order.id.slice(0, 8)}</p>
            <p className="text-sm text-ink-soft">{order.store.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-bold">{formatCurrency(order.total)}</span>
            <Badge tone={order.status === "cancelled" ? "warning" : "success"}>{order.status}</Badge>
          </div>
        </Card>
      ))}
      {!orders.length ? <p className="text-sm text-ink-soft">No orders yet.</p> : null}
    </div>
  );
}
