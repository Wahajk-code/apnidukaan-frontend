import Link from "next/link";

import { Card } from "@/components/ui/primitives";
import { CategoryCard, ProductCard, StoreCard } from "@/components/marketplace/cards";
import { APP_ROUTES } from "@/config/routes";
import type { Product } from "@/domain/product/types";
import type { Store } from "@/domain/store/types";

export const MarketplaceHero = ({
  store
}: {
  store: Store;
}) => (
  <section className="container-shell py-8 md:py-12">
    <Card className="overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(147,150,255,0.32),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.96),var(--surface-low))] p-0">
      <div className="grid gap-8 p-6 md:grid-cols-[1.18fr_0.82fr] md:p-10 xl:min-h-[38rem] xl:items-end">
        <div className="pb-2">
          <p className="text-[11px] uppercase tracking-[0.38em] text-ink-soft">Marketplace Home</p>
          <h1 className="editorial-title mt-4 max-w-xl text-4xl font-semibold leading-[0.95] md:text-6xl xl:text-[5rem]">
            Shop campus essentials through storefronts that actually feel curated.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-ink-soft md:text-base">
            ApniDukaan brings together student sellers, lifestyle drops, and study-week services in one soft, editorial marketplace.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex rounded-pill bg-[linear-gradient(135deg,var(--primary),var(--primary-soft))] px-5 py-3 text-sm font-semibold text-white shadow-card"
              href={`${APP_ROUTES.stores}/${store.slug}`}
            >
              Visit featured store
            </Link>
            <Link className="inline-flex rounded-pill bg-white/86 px-5 py-3 text-sm font-semibold text-ink shadow-ambient" href={`${APP_ROUTES.categories}/stationery`}>
              Browse categories
            </Link>
          </div>
        </div>
        <div className="relative xl:translate-y-10">
          <div className="rounded-[32px] bg-[linear-gradient(155deg,var(--primary),var(--primary-soft))] p-5 text-white shadow-card md:p-6">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[rgba(255,255,255,0.72)]">Featured seller</p>
            <h2 className="editorial-title mt-4 text-3xl font-semibold md:text-4xl">{store.name}</h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[rgba(255,255,255,0.82)]">{store.theme.tagline}</p>
            <div className="mt-10 grid gap-3">
              <div className="rounded-[22px] bg-[rgba(255,255,255,0.12)] p-4 backdrop-blur-sm">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[rgba(255,255,255,0.72)]">Followers</p>
                <p className="mt-2 text-2xl font-semibold">{store.followers}+</p>
              </div>
              <div className="rounded-[22px] bg-[rgba(255,255,255,0.12)] p-4 backdrop-blur-sm">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[rgba(255,255,255,0.72)]">Rating</p>
                <p className="mt-2 text-2xl font-semibold">{store.rating} / 5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  </section>
);

export const MarketplaceCategories = ({
  items
}: {
  items: Array<{ slug: string; name: string; description: string; image?: string }>;
}) => (
  <section className="container-shell py-8">
    <div className="mb-5 flex items-end justify-between">
      <div>
        <p className="text-[11px] uppercase tracking-[0.35em] text-ink-soft">Explore</p>
        <h2 className="editorial-title mt-2 text-3xl font-semibold md:text-[2.5rem]">Featured categories</h2>
      </div>
    </div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <CategoryCard
          description={item.description}
          href={`${APP_ROUTES.categories}/${item.slug}`}
          image={item.image}
          key={item.slug}
          title={item.name}
        />
      ))}
    </div>
  </section>
);

export const MarketplaceGridSection = ({
  eyebrow,
  title,
  stores,
  products
}: {
  eyebrow: string;
  title: string;
  stores?: Store[];
  products?: Product[];
}) => (
  <section className="container-shell py-8">
    <p className="text-[11px] uppercase tracking-[0.35em] text-ink-soft">{eyebrow}</p>
    <h2 className="editorial-title mt-2 text-3xl font-semibold md:text-[2.5rem]">{title}</h2>
    {stores ? <div className="mt-5 grid gap-4 md:grid-cols-2">{stores.map((store) => <StoreCard key={store.id} store={store} />)}</div> : null}
    {products ? (
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    ) : null}
  </section>
);
