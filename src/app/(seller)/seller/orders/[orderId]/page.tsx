"use client";

import { use, useEffect, useState } from "react";

import { Badge, Button, Card, Spinner } from "@/components/ui/primitives";
import type { Order, OrderStatus } from "@/domain/order/types";
import type { PagePropsWithParams } from "@/types/global";
import { sellerOrderService } from "@/services/order.service";
import { formatCurrency } from "@/lib/utils/format-currency";
import { useToast } from "@/hooks/use-toast";
import { ApiClientError } from "@/lib/api/http-error";

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: "processing",
  processing: "shipped",
  shipped: "delivered"
};

export default function SellerOrderDetailPage({ params }: PagePropsWithParams<{ orderId: string }>) {
  const { orderId } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const { pushToast } = useToast();

  if (!order) {
    return (
      <SellerOrderLoader
        onLoaded={setOrder}
        orderId={orderId}
      />
    );
  }

  const nextStatus = NEXT_STATUS[order.status];

  const advance = async () => {
    if (!nextStatus) return;
    setIsUpdating(true);
    try {
      setOrder(await sellerOrderService.updateStatus(order.id, nextStatus));
      pushToast({ title: `Order marked as ${nextStatus}`, tone: "success" });
    } catch (err) {
      pushToast({
        title: "Couldn't update order",
        description: err instanceof ApiClientError ? err.message : "Please try again.",
        tone: "destructive"
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const markPaymentReceived = async () => {
    setIsUpdating(true);
    try {
      setOrder(await sellerOrderService.markPaymentReceived(order.id));
      pushToast({ title: "Payment marked as received", tone: "success" });
    } catch (err) {
      pushToast({
        title: "Couldn't update payment",
        description: err instanceof ApiClientError ? err.message : "Please try again.",
        tone: "destructive"
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="editorial-title text-3xl font-semibold">Order {order.id.slice(0, 8)}</h1>
          <p className="mt-2 text-sm text-ink-soft">
            {order.addressSnapshot.fullName} · {order.addressSnapshot.phone}
          </p>
          <p className="text-sm text-ink-soft">{order.addressSnapshot.addressLine}</p>
        </div>
        <Badge tone={order.status === "cancelled" ? "warning" : "success"}>{order.status}</Badge>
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

      <div className="mt-6 flex flex-wrap gap-3">
        {nextStatus ? (
          <Button disabled={isUpdating} onClick={() => void advance()}>
            Mark as {nextStatus}
          </Button>
        ) : null}
        {order.paymentMethod === "bank_transfer" && !order.paymentReceivedAt ? (
          <Button disabled={isUpdating} onClick={() => void markPaymentReceived()} variant="outline">
            Mark payment received
          </Button>
        ) : null}
      </div>
    </Card>
  );
}

function SellerOrderLoader({ orderId, onLoaded }: { orderId: string; onLoaded: (order: Order) => void }) {
  useEffect(() => {
    // Sellers only have a per-store order list endpoint; find the matching order across their store's queue.
    void (async () => {
      const { myStoreService } = await import("@/services/storefront.service");
      const store = await myStoreService.getMine();
      const orders = await sellerOrderService.getForStore(store.id);
      const match = orders.find((item) => item.id === orderId);
      if (match) onLoaded(match);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner />
    </div>
  );
}
