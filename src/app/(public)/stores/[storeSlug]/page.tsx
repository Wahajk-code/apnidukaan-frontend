import Image from "next/image";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { StoreQuickAddButton } from "@/components/store/store-quick-add-button";
import { APP_ROUTES } from "@/config/routes";
import type { PagePropsWithParams } from "@/types/global";
import { storeService } from "@/services/store.service";
import { formatCurrency } from "@/lib/utils/format-currency";

export default async function StorePage({ params }: PagePropsWithParams<{ storeSlug: string }>) {
  const { storeSlug } = await params;
  const { store, products } = await storeService.getStoreBySlug(storeSlug);

  return (
    <div className="min-h-screen bg-[#f5f6f9] text-[#2c2f31]">
      <nav className="fixed top-0 z-50 w-full bg-white/70 shadow-[0_8px_30px_rgb(88,77,178,0.05)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-full items-center justify-between px-6 py-4 md:px-8">
          <div className="flex items-center gap-4 md:gap-8">
            <Link className="text-2xl font-bold tracking-tight text-indigo-700" href={APP_ROUTES.home}>
              NUST Market
            </Link>
            <div className="hidden items-center gap-6 text-sm font-medium md:flex">
              <a className="text-slate-600 transition-colors duration-200 hover:text-indigo-500" href="#">
                Explore
              </a>
              <a className="border-b-2 border-indigo-600 font-bold text-indigo-600" href="#">
                Sellers
              </a>
              <a className="text-slate-600 transition-colors duration-200 hover:text-indigo-500" href="#">
                Categories
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative hidden lg:block">
              <input
                className="w-64 rounded-full bg-[#dadde1]/40 px-6 py-2 pr-12 text-sm outline-none transition-all focus:bg-white focus:ring-2 focus:ring-[#584db2]/20"
                placeholder="Search curated collections..."
                type="text"
              />
              <span className="absolute right-4 top-2 text-slate-400">
                <AppIcon className="h-4 w-4" name="search" />
              </span>
            </div>
            <div className="flex gap-4">
              <button className="scale-95 text-slate-600 transition-transform active:scale-90" type="button">
                <AppIcon name="shopping_cart" />
              </button>
              <button className="scale-95 text-slate-600 transition-transform active:scale-90" type="button">
                <AppIcon name="account_circle" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 pb-32 pt-24 md:px-16">
        <section className="relative mb-24 md:mb-32">
          <div className="relative h-[280px] w-full overflow-hidden rounded-xl shadow-2xl md:h-[400px]">
            <Image alt={store.name} className="object-cover" fill priority sizes="(max-width: 768px) 100vw, 1120px" src={store.coverImage} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          <div className="relative mt-6 flex flex-col gap-6 md:absolute md:-bottom-20 md:left-12 md:mt-0 md:flex-row md:items-end md:gap-8">
            <div className="relative">
              <div className="h-32 w-32 overflow-hidden rounded-lg border-8 border-[#f5f6f9] bg-white shadow-xl md:h-44 md:w-44">
                <Image alt={store.ownerName} className="h-full w-full object-cover" height={176} src={store.coverImage} width={176} style={{ height: "auto" }} />
              </div>
            </div>
            <div className="md:pb-4">
              <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-[#2c2f31] md:text-5xl">{store.name}</h1>
              <div className="flex flex-wrap items-center gap-4 md:gap-6">
                <div className="flex items-center gap-2 rounded-full bg-[#9e93fe]/20 px-4 py-1 text-sm font-bold text-[#584db2]">
                  <AppIcon className="h-4 w-4" name="verified" />
                  <span>Premium Seller</span>
                </div>
                <span className="text-sm font-semibold text-[#595c5e]">{store.followers} Followers</span>
                <span className="text-sm font-semibold text-[#595c5e]">{products.length * 53} Sales</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-4 md:absolute md:-bottom-16 md:right-0 md:mt-0">
            <button className="rounded-full bg-gradient-to-br from-[#584db2] to-[#9e93fe] px-8 py-3 font-bold text-[#f5f0ff] shadow-lg shadow-[#584db2]/20 transition-all hover:scale-105 active:scale-95" type="button">
              Follow Store
            </button>
            <button className="rounded-full bg-white p-3 text-[#2c2f31] shadow-lg transition-all hover:bg-[#eff1f4]" type="button">
              <AppIcon name="share" />
            </button>
          </div>
        </section>

        <section className="mb-24 grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-6 md:col-span-4">
            <h3 className="text-2xl font-bold tracking-tight">About</h3>
            <p className="leading-relaxed text-[#595c5e]">
              Elevating your daily grind through minimal design and functional aesthetics. We source high-quality stationery and tech accessories for the modern digital nomad.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Stationery", "Tech", "Minimalist"].map((item) => (
                <span className="rounded-full bg-[#eff1f4] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#595c5e]" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="grid h-auto grid-cols-3 gap-4 md:col-span-8 md:h-64">
            <div className="group relative col-span-3 overflow-hidden rounded-lg md:col-span-2 md:row-span-2">
              <Image alt="The Journal Series" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" height={512} src={products[0]?.image ?? store.coverImage} width={768} />
              <div className="absolute inset-0 flex items-end bg-black/20 p-6">
                <span className="text-xl font-bold text-white">The Journal Series</span>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-lg">
              <Image alt="Tech collection" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" height={256} src={products[1]?.image ?? store.coverImage} width={256} />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <span className="font-bold text-white">Tech</span>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-lg">
              <Image alt="Writing collection" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" height={256} src={products[2]?.image ?? store.coverImage} width={256} />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <span className="font-bold text-white">Writing</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-12 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#584db2]">Curated Selection</span>
              <h2 className="mt-2 text-4xl font-extrabold tracking-tight">New Arrivals</h2>
            </div>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 rounded-full bg-white px-6 py-2 text-sm font-bold shadow-sm" type="button">
                Sort by: Latest <AppIcon className="h-4 w-4" name="expand_more" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => {
              const offsetClass = index === 1 ? "lg:pt-12" : index === 3 ? "lg:-mt-12" : index === 5 ? "lg:pt-24" : "";
              const soldOut = index === 4;

              return (
                <div className={`group ${offsetClass}`} key={product.id}>
                  <div className="relative mb-6 aspect-[4/5] overflow-hidden rounded-lg bg-[#eff1f4]">
                    <Image alt={product.title} className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${soldOut ? "opacity-60" : ""}`} height={480} src={product.image} width={384} />
                    {index === 0 ? (
                      <div className="absolute left-4 top-4">
                        <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#584db2]">New</span>
                      </div>
                    ) : null}
                    {soldOut ? (
                      <div className="absolute left-4 top-4">
                        <span className="rounded-full bg-[#b41340] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Sold Out</span>
                      </div>
                    ) : (
                      <StoreQuickAddButton product={product} />
                    )}
                  </div>
                  <div className={`flex items-start justify-between ${soldOut ? "opacity-60" : ""}`}>
                    <div>
                      <h4 className="mb-1 text-xl font-bold">{product.title}</h4>
                      <p className="text-sm text-[#595c5e]">{product.badge ?? `${product.category} / ${product.stock} in stock`}</p>
                    </div>
                    <span className="text-xl font-extrabold text-[#584db2]">{formatCurrency(product.price)}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-24 flex justify-center">
            <button className="rounded-full border border-[#abadb0]/30 px-12 py-4 font-bold transition-all hover:bg-[#eff1f4]" type="button">
              Load More Items
            </button>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around rounded-t-[2rem] border-t border-slate-100 bg-white/80 px-4 pb-6 pt-3 shadow-[0_-10px_40px_rgba(88,77,178,0.08)] backdrop-blur-lg md:hidden">
        <Link className="flex flex-col items-center justify-center rounded-2xl bg-indigo-50 px-5 py-2 text-indigo-700" href={APP_ROUTES.home}>
          <AppIcon name="home" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
        </Link>
        <button className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" type="button">
          <AppIcon name="search" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Search</span>
        </button>
        <Link className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" href={APP_ROUTES.orders}>
          <AppIcon name="receipt_long" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Orders</span>
        </Link>
        <Link className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" href={APP_ROUTES.account}>
          <AppIcon name="person" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
