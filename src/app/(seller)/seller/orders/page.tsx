"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Badge, Card, EmptyState, Spinner } from "@/components/ui/primitives";
import { APP_ROUTES } from "@/config/routes";
import type { Order } from "@/domain/order/types";
import { useMyStore } from "@/hooks/use-my-store";
import { sellerOrderService } from "@/services/order.service";
import { formatCurrency } from "@/lib/utils/format-currency";

export default function SellerOrdersPage() {
  const { store, isLoading: isStoreLoading, hasStore } = useMyStore();
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    if (!store) return;
    void sellerOrderService.getForStore(store.id).then(setOrders);
  }, [store]);

  if (isStoreLoading || (hasStore && orders === null)) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!hasStore) {
    return <EmptyState description="Create your store to start receiving orders." title="No store yet" />;
  }

  return (
    <div className="grid gap-4">
      {orders?.length ? (
        orders.map((order) => (
          <Link href={`${APP_ROUTES.sellerOrders}/${order.id}`} key={order.id}>
            <Card className="flex items-center justify-between gap-3 bg-white">
              <div>
                <p className="font-semibold">{order.id.slice(0, 8)}</p>
                <p className="text-sm text-ink-soft">
                  {order.addressSnapshot.fullName} · {formatCurrency(order.total)}
                </p>
              </div>
              <Badge tone={order.status === "cancelled" ? "warning" : "success"}>{order.status}</Badge>
            </Card>
          </Link>
        ))
      ) : (
        <EmptyState description="Orders placed on your store will show up here." title="No orders yet" />
      )}
    </div>
  );
}
