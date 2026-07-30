"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { Button, Spinner } from "@/components/ui/primitives";
import { APP_ROUTES } from "@/config/routes";
import { primaryImageUrl, type Product } from "@/domain/product/types";
import type { Order } from "@/domain/order/types";
import { useMyStore } from "@/hooks/use-my-store";
import { sellerProductService } from "@/services/product.service";
import { sellerOrderService } from "@/services/order.service";
import { formatCurrency } from "@/lib/utils/format-currency";

export default function SellerDashboardPage() {
  const { store, isLoading: isStoreLoading, hasStore } = useMyStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!store) return;
    void sellerOrderService.getForStore(store.id).then(setOrders);
    void sellerProductService.getMine(store.id).then(setProducts);
  }, [store]);

  if (isStoreLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!hasStore) {
    return (
      <div className="mx-auto max-w-lg py-24 text-center">
        <h1 className="text-3xl font-bold tracking-tight">No store yet</h1>
        <p className="mt-3 text-sm text-ink-soft">Create your storefront to start selling.</p>
        <Link className="mt-6 inline-flex" href={APP_ROUTES.sellerOnboarding}>
          <Button>Create your store</Button>
        </Link>
      </div>
    );
  }

  const pendingOrders = orders.filter((order) => order.status === "pending").length;

  return (
    <div className="min-h-screen bg-[#f5f6f9] text-[#2c2f31]">
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-10 md:px-8">
        <header className="mb-10">
          <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-[#2c2f31]">{store!.name}</h1>
          <p className="text-lg text-[#595c5e]">apnidukaan.com/stores/{store!.handle}</p>
        </header>

        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-lg bg-white p-8 shadow-sm">
            <AppIcon className="mb-4 h-8 w-8 text-[#584db2]" name="pending_actions" />
            <div>
              <h3 className="text-3xl font-extrabold">{pendingOrders}</h3>
              <p className="font-medium text-[#595c5e]">Pending Orders</p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg bg-white p-8 shadow-sm">
            <AppIcon className="mb-4 h-8 w-8 text-[#584db2]" name="inventory_2" />
            <div>
              <h3 className="text-3xl font-extrabold">{products.length}</h3>
              <p className="font-medium text-[#595c5e]">Products listed</p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg bg-white p-8 shadow-sm">
            <AppIcon className="mb-4 h-8 w-8 text-[#584db2]" name="shopping_bag" />
            <div>
              <h3 className="text-3xl font-extrabold">{orders.length}</h3>
              <p className="font-medium text-[#595c5e]">Total orders</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="text-2xl font-extrabold tracking-tight">Recent Orders</h2>
              <Link className="text-sm font-bold text-[#584db2] hover:underline" href={APP_ROUTES.sellerOrders}>
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <Link
                  className="group flex items-center justify-between rounded-lg bg-white p-6 transition-shadow hover:shadow-md"
                  href={`${APP_ROUTES.sellerOrders}/${order.id}`}
                  key={order.id}
                >
                  <div>
                    <h4 className="text-lg font-bold">{order.addressSnapshot.fullName}</h4>
                    <p className="text-sm text-[#595c5e]">{order.id.slice(0, 8)}</p>
                  </div>
                  <div className="flex items-center gap-8">
                    <span className="text-lg font-bold">{formatCurrency(order.total)}</span>
                    <span className="rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#584db2]">
                      {order.status}
                    </span>
                  </div>
                </Link>
              ))}
              {!orders.length ? <p className="text-sm text-ink-soft">No orders yet.</p> : null}
            </div>
          </div>

          <div className="space-y-6">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="text-2xl font-extrabold tracking-tight">Your Products</h2>
              <Link className="flex h-10 w-10 items-center justify-center rounded-full bg-[#584db2] text-white transition-transform hover:scale-105" href={`${APP_ROUTES.sellerProducts}/new`}>
                <AppIcon name="add" />
              </Link>
            </div>
            <div className="space-y-4">
              {products.slice(0, 5).map((product) => {
                const image = primaryImageUrl(product);
                return (
                  <Link className="group flex gap-4 rounded-lg bg-[#eff1f4] p-4" href={`${APP_ROUTES.sellerProducts}/${product.id}/edit`} key={product.id}>
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md bg-white">
                      {image ? <Image alt={product.name} className="h-full w-full object-cover" height={96} src={image} width={96} /> : null}
                    </div>
                    <div className="flex flex-1 flex-col justify-between py-1">
                      <div>
                        <h5 className="font-bold text-[#2c2f31]">{product.name}</h5>
                        <p className="text-xs text-[#595c5e]">{product.stock} in stock</p>
                      </div>
                      <span className="font-extrabold text-[#584db2]">{formatCurrency(product.price)}</span>
                    </div>
                  </Link>
                );
              })}
              {!products.length ? <p className="text-sm text-ink-soft">No products yet.</p> : null}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
