"use client";

import { useEffect, useState } from "react";

import { Badge, Card, Select, Spinner } from "@/components/ui/primitives";
import type { Store, StoreStatus } from "@/domain/store/types";
import { adminService } from "@/services/admin.service";
import { useToast } from "@/hooks/use-toast";
import { ApiClientError } from "@/lib/api/http-error";

const STATUS_OPTIONS: StoreStatus[] = ["pending", "active", "paused", "suspended"];

export default function AdminSellersPage() {
  const [stores, setStores] = useState<Store[] | null>(null);
  const { pushToast } = useToast();

  useEffect(() => {
    void adminService.getStores().then(setStores);
  }, []);

  const updateStatus = async (storeId: string, status: StoreStatus) => {
    try {
      const updated = await adminService.updateStoreStatus(storeId, status);
      setStores((current) => current?.map((store) => (store.id === storeId ? updated : store)) ?? null);
      pushToast({ title: "Store status updated", description: `${updated.name} → ${status}`, tone: "success" });
    } catch (err) {
      pushToast({
        title: "Couldn't update status",
        description: err instanceof ApiClientError ? err.message : "Please try again.",
        tone: "destructive"
      });
    }
  };

  if (stores === null) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <Card className="bg-[linear-gradient(160deg,rgba(255,255,255,0.98),rgba(244,238,255,0.95))]">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Seller Moderation</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Every storefront, reviewed with context.</h1>
      </Card>

      <div className="grid gap-4">
        {stores.map((store) => (
          <Card className="bg-white" key={store.id}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{store.name}</h2>
                <p className="mt-2 text-sm text-ink-soft">apnidukaan.com/stores/{store.handle}</p>
              </div>
              <div className="flex flex-col items-start gap-3 md:items-end">
                <Badge tone={store.status === "active" ? "success" : "warning"}>{store.status}</Badge>
                <Select onChange={(event) => void updateStatus(store.id, event.target.value as StoreStatus)} value={store.status}>
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
            {store.description ? <p className="mt-5 max-w-3xl text-sm leading-7 text-ink-soft">{store.description}</p> : null}
          </Card>
        ))}
        {!stores.length ? <p className="text-sm text-ink-soft">No stores yet.</p> : null}
      </div>
    </div>
  );
}
