"use client";

import { useEffect, useState } from "react";

import { Card, Spinner } from "@/components/ui/primitives";
import { adminService } from "@/services/admin.service";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<{ pendingStores: number; totalStores: number; liveOrders: number } | null>(null);

  useEffect(() => {
    void Promise.all([adminService.getStores(), adminService.getOrders()]).then(([stores, orders]) => {
      setStats({
        pendingStores: stores.filter((store) => store.status === "pending").length,
        totalStores: stores.length,
        liveOrders: orders.filter((order) => order.status !== "delivered" && order.status !== "cancelled").length
      });
    });
  }, []);

  if (!stats) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <Card className="bg-[linear-gradient(135deg,#2c2f31,#584db2)] p-8 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">Admin Console</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Moderation with a denser, clearer overview.</h1>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Pending stores", value: `${stats.pendingStores}` },
          { label: "Total stores", value: `${stats.totalStores}` },
          { label: "Live orders", value: `${stats.liveOrders}` }
        ].map((metric) => (
          <Card className="bg-white" key={metric.label}>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink-soft">{metric.label}</p>
            <p className="mt-4 text-3xl font-extrabold tracking-tight">{metric.value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
