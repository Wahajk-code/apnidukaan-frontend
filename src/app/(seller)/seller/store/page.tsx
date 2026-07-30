"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { AppIcon } from "@/components/layout/icon";
import { Badge, Button, Card, Spinner } from "@/components/ui/primitives";
import { APP_ROUTES } from "@/config/routes";
import { useMyStore } from "@/hooks/use-my-store";
import { myStoreService } from "@/services/storefront.service";
import { useToast } from "@/hooks/use-toast";
import { ApiClientError } from "@/lib/api/http-error";

export default function SellerStorePage() {
  const { store, isLoading, hasStore, reload } = useMyStore();
  const router = useRouter();
  const { pushToast } = useToast();

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!hasStore) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <h1 className="text-3xl font-bold tracking-tight">No store yet</h1>
        <p className="mt-3 text-sm text-ink-soft">Create your storefront to start selling.</p>
        <Link className="mt-6 inline-flex" href={APP_ROUTES.sellerOnboarding}>
          <Button>Create your store</Button>
        </Link>
      </div>
    );
  }

  const togglePublish = async () => {
    if (!store) return;
    try {
      if (store.publishedAt) {
        await myStoreService.unpublish(store.id);
        pushToast({ title: "Store unpublished", tone: "default" });
      } else {
        await myStoreService.publish(store.id);
        pushToast({ title: "Store published", description: "Your storefront is now live.", tone: "success" });
      }
      await reload();
      router.refresh();
    } catch (err) {
      pushToast({
        title: "Couldn't update store",
        description: err instanceof ApiClientError ? err.message : "Please try again.",
        tone: "destructive"
      });
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 py-12">
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#584db2]">Your store</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">{store!.name}</h1>
          </div>
          <Badge tone={store!.publishedAt ? "success" : "warning"}>{store!.publishedAt ? "Published" : "Draft"}</Badge>
        </div>
        <p className="text-sm text-ink-soft">apnidukaan.com/stores/{store!.handle}</p>
        {store!.description ? <p className="text-sm text-ink-soft">{store!.description}</p> : null}

        <div className="flex flex-wrap gap-3 pt-2">
          <Link href={`${APP_ROUTES.stores}/${store!.handle}`} target="_blank">
            <Button variant="outline">
              <AppIcon className="mr-2" name="link" />
              View storefront
            </Button>
          </Link>
          <Link href={APP_ROUTES.sellerStoreCustomize}>
            <Button variant="outline">Customize</Button>
          </Link>
          <Link href={APP_ROUTES.sellerProducts}>
            <Button variant="outline">Manage products</Button>
          </Link>
          <Button onClick={() => void togglePublish()} variant={store!.publishedAt ? "outline" : "primary"}>
            {store!.publishedAt ? "Unpublish" : "Publish store"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
