"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Badge, Button, Card, EmptyState, Spinner } from "@/components/ui/primitives";
import { primaryImageUrl, type Product } from "@/domain/product/types";
import { useMyStore } from "@/hooks/use-my-store";
import { APP_ROUTES } from "@/config/routes";
import { formatCurrency } from "@/lib/utils/format-currency";
import { sellerProductService } from "@/services/product.service";

export default function SellerProductsPage() {
  const { store, isLoading: isStoreLoading, hasStore } = useMyStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!store) return;
    void sellerProductService.getMine(store.id).then((items) => {
      setProducts(items);
      setIsLoading(false);
    });
  }, [store]);

  if (isStoreLoading || (hasStore && isLoading)) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!hasStore) {
    return <EmptyState description="Create your store before adding products." title="No store yet" />;
  }

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h1 className="editorial-title text-3xl font-semibold">Products</h1>
        <Link href={`${APP_ROUTES.sellerProducts}/new`}>
          <Button>Add product</Button>
        </Link>
      </div>

      {products.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((product) => {
            const image = primaryImageUrl(product);
            return (
              <Link href={`${APP_ROUTES.sellerProducts}/${product.id}/edit`} key={product.id}>
                <Card className="flex items-center gap-4">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-surface-low">
                    {image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img alt={product.name} className="h-full w-full object-cover" src={image} />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{product.name}</p>
                    <p className="text-sm text-ink-soft">
                      {formatCurrency(product.price)} · {product.stock} in stock
                    </p>
                  </div>
                  <Badge tone={product.status === "published" ? "success" : "default"}>{product.status}</Badge>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <EmptyState description="Add your first product to start selling." title="No products yet" />
      )}
    </div>
  );
}
