import Link from "next/link";
import { notFound } from "next/navigation";

import { AppIcon } from "@/components/layout/icon";
import { AboutSection, FooterSection, HeroSection, ProductGridSection } from "@/components/storefront/sections";
import { APP_ROUTES } from "@/config/routes";
import type { PagePropsWithParams } from "@/types/global";
import { storeService } from "@/services/store.service";
import { ApiClientError } from "@/lib/api/http-error";

export default async function StorePage({ params }: PagePropsWithParams<{ storeSlug: string }>) {
  const { storeSlug } = await params;

  const result = await storeService.getStoreBySlug(storeSlug).catch((err: unknown) => {
    if (err instanceof ApiClientError && err.statusCode === 404) return null;
    throw err;
  });

  if (!result) notFound();
  const { store, products } = result;
  const [hero, productGrid, about, footer] = store.layoutConfig.sections;

  return (
    <div className="min-h-screen bg-[#f5f6f9] text-[#2c2f31]">
      <nav className="fixed top-0 z-50 w-full bg-white/70 shadow-[0_8px_30px_rgb(88,77,178,0.05)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
          <Link className="text-2xl font-bold tracking-tight text-indigo-700" href={APP_ROUTES.home}>
            ApniDukaan
          </Link>
          <div className="flex items-center gap-4">
            <Link className="p-2 text-slate-600 transition-colors hover:text-[#584db2]" href={APP_ROUTES.cart}>
              <AppIcon name="shopping_cart" />
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl space-y-24 px-4 pb-32 pt-24 md:px-16">
        <HeroSection section={hero} storeName={store.name} />
        <ProductGridSection products={products} section={productGrid} storeHandle={store.handle} />
        <AboutSection section={about} />
        <FooterSection section={footer} />
      </main>
    </div>
  );
}
