import Image from "next/image";

import { AppIcon } from "@/components/layout/icon";
import { ProductCard } from "@/components/marketplace/cards";
import { EmptyState, Pagination } from "@/components/ui/primitives";
import type { PagePropsWithParams } from "@/types/global";
import { marketplaceService } from "@/services/marketplace.service";

export default async function CategoryPage({ params }: PagePropsWithParams<{ slug: string }>) {
  const { slug } = await params;
  const { category, products } = await marketplaceService.getCategoryBySlug(slug);

  return (
    <div className="min-h-screen bg-[#f5f6f9] text-[#2c2f31]">
      <main className="mx-auto max-w-7xl px-6 py-10 md:px-8">
        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="space-y-5">
            <span className="inline-flex rounded-full bg-[#dbc9ff] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.24em] text-[#543199]">
              Curated Category
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">{category.name}</h1>
            <p className="max-w-2xl text-base leading-8 text-[#595c5e]">{category.description}</p>
            <div className="flex flex-wrap gap-3">
              {["Most loved", "Campus picks", "New this week"].map((chip) => (
                <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#595c5e] shadow-sm" key={chip}>
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="grid h-[320px] grid-cols-3 gap-4 md:h-[360px]">
            <div className="relative col-span-2 row-span-2 overflow-hidden rounded-[28px] bg-[#eff1f4] shadow-[0_24px_60px_rgba(88,77,178,0.08)]">
              <Image alt={category.name} className="h-full w-full object-cover" fill sizes="(max-width: 1024px) 100vw, 40vw" src={category.image} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-full bg-white/85 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#584db2] backdrop-blur">
                {products.length} Pieces
              </div>
            </div>
            {products.slice(0, 2).map((product) => (
              <div className="relative overflow-hidden rounded-[22px] bg-[#eff1f4]" key={product.id}>
                <Image alt={product.title} className="h-full w-full object-cover" fill sizes="(max-width: 1024px) 50vw, 16vw" src={product.image} />
                <div className="absolute inset-0 bg-black/10" />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 flex flex-col gap-4 rounded-[28px] bg-white/80 p-5 shadow-[0_20px_48px_rgba(88,77,178,0.06)] backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full border border-[#abadb0]/20 bg-white px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#eff1f4]" type="button">
              Filter
            </button>
            <button className="rounded-full bg-[#584db2] px-5 py-3 text-sm font-semibold text-white" type="button">
              In stock
            </button>
            <button className="rounded-full border border-[#abadb0]/20 bg-white px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#eff1f4]" type="button">
              Premium picks
            </button>
          </div>
          <button className="flex items-center gap-2 rounded-full bg-[#eff1f4] px-5 py-3 text-sm font-bold text-[#2c2f31]" type="button">
            Sort by: Latest
            <AppIcon className="h-4 w-4" name="expand_more" />
          </button>
        </section>

        {products.length ? (
          <>
            <section className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product, index) => {
                const offsetClass = index === 1 ? "xl:pt-10" : index === 3 ? "xl:-mt-8" : "";
                return (
                  <div className={offsetClass} key={product.id}>
                    <ProductCard product={product} />
                  </div>
                );
              })}
            </section>
            <div className="mt-10 flex justify-center">
              <Pagination />
            </div>
          </>
        ) : (
          <div className="mt-10">
            <EmptyState description="This category is still waiting for its first polished drop." title="Nothing here yet" />
          </div>
        )}
      </main>
    </div>
  );
}
