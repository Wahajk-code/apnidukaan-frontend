import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AppIcon } from "@/components/layout/icon";
import { ProductDetailActions } from "@/components/product/product-detail-actions";
import { APP_ROUTES } from "@/config/routes";
import { primaryImageUrl } from "@/domain/product/types";
import type { PagePropsWithParams } from "@/types/global";
import { productService } from "@/services/product.service";
import { storeService } from "@/services/store.service";
import { formatCurrency } from "@/lib/utils/format-currency";
import { ApiClientError } from "@/lib/api/http-error";

export default async function ProductPage({
  params
}: PagePropsWithParams<{ storeSlug: string; productSlug: string }>) {
  const { storeSlug, productSlug } = await params;

  const store = await storeService.getStoreBySlug(storeSlug).then(
    (result) => result.store,
    (err: unknown) => {
      if (err instanceof ApiClientError && err.statusCode === 404) return null;
      throw err;
    }
  );
  if (!store) notFound();

  const product = await productService.getProductBySlug(store.id, productSlug).catch((err: unknown) => {
    if (err instanceof ApiClientError && err.statusCode === 404) return null;
    throw err;
  });
  if (!product) notFound();

  const image = primaryImageUrl(product);

  return (
    <div className="min-h-screen bg-[#f5f6f9] pb-32 text-[#2c2f31]">
      <nav className="fixed top-0 z-50 w-full bg-white/70 shadow-[0_8px_30px_rgb(88,77,178,0.05)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
          <Link className="text-2xl font-bold tracking-tight text-indigo-700" href={`${APP_ROUTES.stores}/${store.handle}`}>
            {store.name}
          </Link>
          <Link className="p-2 text-slate-600 transition-colors hover:text-[#584db2]" href={APP_ROUTES.cart}>
            <AppIcon name="shopping_cart" />
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 pt-32 md:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-[#eff1f4]">
              {image ? <Image alt={product.name} className="h-full w-full object-cover" fill priority sizes="(max-width: 768px) 100vw, 800px" src={image} /> : null}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight">{product.name}</h1>
            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-extrabold text-[#584db2]">{formatCurrency(product.price)}</span>
              {product.compareAtPrice ? (
                <span className="text-xl font-medium text-[#595c5e]/40 line-through">{formatCurrency(product.compareAtPrice)}</span>
              ) : null}
            </div>
            {product.description ? <p className="leading-relaxed text-[#595c5e]">{product.description}</p> : null}
            <p className="text-sm font-semibold text-[#595c5e]">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>
          </div>
        </div>
      </main>

      <ProductDetailActions product={product} />
    </div>
  );
}
