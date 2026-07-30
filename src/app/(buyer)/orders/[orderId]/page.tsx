"use client";

import { use, useEffect, useState } from "react";

import { Badge, Button, Card, Spinner } from "@/components/ui/primitives";
import type { Order } from "@/domain/order/types";
import type { PagePropsWithParams } from "@/types/global";
import { orderService } from "@/services/order.service";
import { formatCurrency } from "@/lib/utils/format-currency";
import { formatDate } from "@/lib/utils/format-date";
import { useToast } from "@/hooks/use-toast";
import { ApiClientError } from "@/lib/api/http-error";

export default function OrderDetailPage({ params }: PagePropsWithParams<{ orderId: string }>) {
  const { orderId } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const { pushToast } = useToast();

  useEffect(() => {
    void orderService.getOrderById(orderId).then(setOrder);
  }, [orderId]);

  if (!order) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  const handleCancel = async () => {
    setIsCancelling(true);
    try {
      setOrder(await orderService.cancel(orderId));
      pushToast({ title: "Order cancelled", tone: "default" });
    } catch (err) {
      pushToast({
        title: "Couldn't cancel order",
        description: err instanceof ApiClientError ? err.message : "Please try again.",
        tone: "destructive"
      });
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="editorial-title text-3xl font-semibold">Order {order.id.slice(0, 8)}</h1>
          <p className="mt-2 text-sm text-ink-soft">Placed on {formatDate(order.createdAt)}</p>
        </div>
        <Badge tone={order.status === "cancelled" ? "warning" : "success"}>{order.status}</Badge>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {order.timeline.map((entry) => (
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${entry.reached ? "bg-primary text-white" : "bg-surface-low text-ink-soft"}`}
            key={entry.status}
          >
            {entry.status}
          </span>
        ))}
      </div>

      <div className="mt-6 grid gap-3">
        {order.items.map((item) => (
          <div className="flex items-center justify-between rounded-2xl bg-surface-low p-4" key={item.id}>
            <div>
              <p className="font-semibold">{item.product.name}</p>
              <p className="text-sm text-ink-soft">Qty {item.qty}</p>
            </div>
            <span className="font-semibold">{formatCurrency(item.unitPrice * item.qty)}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-2 rounded-2xl bg-surface-low p-4 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(order.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{formatCurrency(order.shippingFee)}</span>
        </div>
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>{formatCurrency(order.total)}</span>
        </div>
      </div>

      {order.status === "pending" ? (
        <Button className="mt-6 w-fit" disabled={isCancelling} onClick={() => void handleCancel()} variant="destructive">
          {isCancelling ? "Cancelling…" : "Cancel order"}
        </Button>
      ) : null}
    </Card>
  );
}
