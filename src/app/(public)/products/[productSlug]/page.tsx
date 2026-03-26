import Image from "next/image";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { APP_ROUTES } from "@/config/routes";
import type { PagePropsWithParams } from "@/types/global";
import { productService } from "@/services/product.service";
import { storeService } from "@/services/store.service";
import { formatCurrency } from "@/lib/utils/format-currency";

const storeSlugById: Record<string, string> = {
  "store-1": "studio-sadaf",
  "store-2": "hostel-bites",
  "store-3": "pixel-cart"
};

const recommendedItems = [
  {
    title: "Universal Headset Stand",
    price: "$29.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1GnXWWkY2wblnRD00ZYcZLKzvLfqs4ULBSpx9uaTGBA8GWUWEMe_HeXUuRtwY3ryOeV1p2EZZ-5yR9egx9vx58_EvjcYiHlWNBakurzYUJ4GnqPM7_m0aBp8SIR1634I_66fSSE8h0hPKS9g1way013pBY0zcgjBYZs5h4lGLu6SFY-7QLShiaAiuu7As6UXTRx_7dSkpxZQNIFvmD7QJYfcBJchVmiycFXIm3VFk02tq6cKoZZ9VSOwmBuPLm81SFSIkaPLGB7wL"
  },
  {
    title: "65W PD Charging Hub",
    price: "$45.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBnGwRGRp5wE1lwSqwXNS9ytLq7lVCXwNaom6N8iWPYBTYJrPHqsklCIB1L_mA72ZnaR0QC-FKdhCkPjMkR4R13WfxqxinlxjYUc_s6f8v_L8bmkq1GlDsMOnu-xRreiRFHdcy0l953abax6Opb7Shvo5M9zkqHIAglXOe-EgR3cUVjxmUeC_zvN5cRyrvqBfChFtSz8cbCxjv286e2uZu2-dL1c1NPlElxB9nVOiyF3x4NUsbhJW5gXxJE1SwEgaWtJXmFPC5KCX56"
  },
  {
    title: "Hard Shell Travel Case",
    price: "$19.99",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0czno-TbbsVOQWrMFIyZgUsLzQQEWrts3IPLIFBRXHqxbg7jH_fNGJUW3XYRhxtuHxQWHWqaru8Y5kKjeOlfsREQsIqFp7DmPLOn10KiEVrA5IlOPslWY_r6qrTvusWLoy3DC_oHjYhnT2Og5mCipc7q_xWl5NK6fvuadZBoWTUsRbGKecReotC5hp9skJ3nlg_LAkEes08-XcdrWqMzraiZN7_wEd5SGZkPC8iFr5FuylmPW-_HdXRRwsmfUPiuHh946-5FkDgL-"
  },
  {
    title: "Premium Hi-Fi Cable",
    price: "$35.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCtATsQEi5uYItWtu_J4-fZYyWPv42RQM6CojU_GH4D4YUU9wEby9dOgg3COoYtr-DKhHI03dZZ_IVq5lEjBLK0sgnNTkiy0__EFMcdH8_dId15LMSMeVPM55PHUnMUBGubUZeWxwZ8wwePzOd0rzS8bZkGz_G7_K8LodBSagnk1mp1_u8amrNpJtmB8WK5lvqpQLMBp3OevWZR6RFOM8hCIpFPfSczNU2MajpX4Xw5I9tV6kpgWTbsuzOt73a-YKUkLYH1zPKOghcu"
  }
];

export default async function ProductPage({ params }: PagePropsWithParams<{ productSlug: string }>) {
  const { productSlug } = await params;
  const product = await productService.getProductBySlug(productSlug);
  const { store } = await storeService.getStoreBySlug(storeSlugById[product.storeId] ?? "studio-sadaf");

  return (
    <div className="min-h-screen bg-[#f5f6f9] text-[#2c2f31]">
      <nav className="fixed top-0 z-50 w-full bg-white/70 shadow-[0_8px_30px_rgb(88,77,178,0.05)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
          <div className="flex items-center gap-8">
            <Link className="text-2xl font-bold tracking-tight text-indigo-700" href={APP_ROUTES.home}>
              NUST Market
            </Link>
            <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
              <a className="transition-colors duration-200 hover:text-indigo-500" href="#">
                Explore
              </a>
              <a className="transition-colors duration-200 hover:text-indigo-500" href="#">
                Categories
              </a>
              <a className="transition-colors duration-200 hover:text-indigo-500" href="#">
                Deals
              </a>
            </div>
          </div>
          <div className="mx-8 hidden max-w-md flex-1 md:block">
            <div className="group relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <AppIcon name="search" />
              </span>
              <input
                className="w-full rounded-full bg-slate-100/50 py-2.5 pl-12 pr-4 outline-none transition-all focus:bg-white focus:ring-2 focus:ring-[#584db2]/20"
                placeholder="Search for products..."
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-600 transition-colors hover:text-[#584db2]" type="button">
              <AppIcon name="shopping_cart" />
            </button>
            <button className="p-2 text-slate-600 transition-colors hover:text-[#584db2]" type="button">
              <AppIcon name="account_circle" />
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-8">
        <nav className="mb-12 flex items-center gap-2 text-sm text-[#595c5e]/60">
          <a className="transition-colors hover:text-[#584db2]" href="#">
            Electronics
          </a>
          <AppIcon className="h-3 w-3" name="chevron_right" />
          <a className="transition-colors hover:text-[#584db2]" href="#">
            Audio
          </a>
          <AppIcon className="h-3 w-3" name="chevron_right" />
          <span className="font-semibold text-[#2c2f31]">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            <div className="group premium-shadow relative aspect-square overflow-hidden rounded-xl bg-[#eff1f4]">
              <Image alt={product.title} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" height={800} priority src={product.gallery[0]} width={800} />
              <div className="absolute right-6 top-6">
                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-[#2c2f31] shadow-sm backdrop-blur transition-colors hover:text-[#b41340]" type="button">
                  <AppIcon name="favorite" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {product.gallery.slice(0, 4).map((image, index) => (
                <div
                  className={index === 0 ? "aspect-square overflow-hidden rounded-lg border-2 border-[#584db2] p-1" : "aspect-square cursor-pointer overflow-hidden rounded-lg bg-[#eff1f4] transition-colors hover:bg-[#e0e3e6]"}
                  key={image}
                >
                  {index === 3 ? (
                    <div className="flex h-full w-full items-center justify-center rounded-md bg-[#e6e8ec] text-[#584db2]">
                      <span className="font-bold">+2</span>
                    </div>
                  ) : (
                    <Image alt={`${product.title} ${index + 1}`} className="h-full w-full rounded-md object-cover" height={192} src={image} width={192} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-5 lg:sticky lg:top-32">
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#dbc9ff] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#543199]">Premium Audio</span>
                <span className="flex items-center gap-1 text-sm text-[#595c5e]">
                  <AppIcon className="h-4 w-4 text-amber-500" name="star" />
                  <span className="font-bold">{product.rating}</span> (1.2k Reviews)
                </span>
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl">{product.title}</h1>
              <p className="font-medium text-[#595c5e]">Industry-leading Wireless Noise Cancelling Headphones with Touch Sensor Controls.</p>
            </header>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-extrabold text-[#584db2]">{formatCurrency(product.price)}</span>
              <span className="text-xl font-medium text-[#595c5e]/40 line-through">{formatCurrency(product.originalPrice ?? product.price + 7000)}</span>
              <span className="rounded-md bg-[#b41340]/10 px-2 py-1 text-sm font-bold text-[#b41340]">15% OFF</span>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2c2f31]/60">The Experience</h3>
              <p className="leading-relaxed text-[#595c5e]">{product.description}</p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="mb-3 text-sm font-bold text-[#2c2f31]/80">Select Color</h3>
                <div className="flex gap-3">
                  <button className="h-10 w-10 rounded-full bg-slate-900 ring-2 ring-[#584db2] ring-offset-4" type="button" />
                  <button className="h-10 w-10 rounded-full bg-[#E5DACE] ring-1 ring-[#abadb0] ring-offset-2 transition-all hover:ring-[#584db2]" type="button" />
                  <button className="h-10 w-10 rounded-full bg-slate-400 ring-1 ring-[#abadb0] ring-offset-2 transition-all hover:ring-[#584db2]" type="button" />
                </div>
              </div>
              <div className="flex items-end gap-6">
                <div className="flex-1">
                  <h3 className="mb-3 text-sm font-bold text-[#2c2f31]/80">Quantity</h3>
                  <div className="flex w-32 items-center justify-between rounded-xl bg-[#e0e3e6]/40 px-4 py-3">
                    <button className="text-[#584db2] transition-transform hover:scale-110" type="button">
                      <AppIcon className="h-4 w-4" name="remove" />
                    </button>
                    <span className="font-bold">1</span>
                    <button className="text-[#584db2] transition-transform hover:scale-110" type="button">
                      <AppIcon className="h-4 w-4" name="add" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-4 sm:flex-row">
              <button className="flex flex-[2] items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#584db2_0%,#9e93fe_100%)] py-4 text-lg font-bold text-white shadow-xl shadow-[#584db2]/20 transition-all hover:scale-[1.02] active:scale-[0.98]" type="button">
                <AppIcon name="shopping_bag" />
                Add to Cart
              </button>
              <button className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-transparent bg-white py-4 text-lg font-bold transition-all hover:border-[#584db2]/20" type="button">
                Buy Now
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 rounded-xl bg-white p-4">
                <AppIcon className="text-[#584db2]" name="local_shipping" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase text-[#2c2f31]/40">Shipping</span>
                  <span className="text-xs font-bold">Free Express</span>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-white p-4">
                <AppIcon className="text-[#584db2]" name="verified_user" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase text-[#2c2f31]/40">Warranty</span>
                  <span className="text-xs font-bold">2 Year Sony</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-32">
          <h2 className="mb-12 text-3xl font-extrabold">Technical Mastery</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="premium-shadow flex flex-col items-center gap-8 rounded-xl bg-white p-10 text-center md:col-span-2 md:flex-row md:text-left">
              <div className="flex-1 space-y-4">
                <AppIcon className="h-10 w-10 text-[#584db2]" name="devices" />
                <h3 className="text-2xl font-bold">Seamless Switching</h3>
                <p className="leading-relaxed text-[#595c5e]">Pair with two Bluetooth devices at the same time and switch between them automatically when a call comes in.</p>
              </div>
              <div className="relative h-48 w-full overflow-hidden rounded-lg bg-indigo-50 md:flex-1">
                <Image alt="Connectivity Tech" className="h-full w-full object-cover opacity-60" height={240} src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAF9wdxAkYJG77p9-RoCNloNRzR36ZsEtsKEHvmW208p9480hOjGQw6DV2L0qrOqPuje2fWZEi2HEwWL3uaE0vC18zFbtfMBLx6_dgpSG1xsvc6xxQCKaOU_0Mw59l8oBgGSgS1AsdWV7yPfP1u3ajNG_1n2C5VzHDjVQv17LueenaNQYLTVKRHa0fAqCndFG21Di2gFfYe3DMZQkjtg-ryhDzZgJ6JTKxXeuF5DSayffsQAFlXtjiLJzme27YCLW2S7xoBc5vnNIC" width={420} />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl bg-[#584db2] p-10 text-[#f5f0ff]">
              <AppIcon className="h-12 w-12" name="battery_charging_full" />
              <div className="space-y-2">
                <span className="text-5xl font-black">30h</span>
                <h3 className="text-xl font-bold">Playback Time</h3>
                <p className="text-sm text-[#f5f0ff]/70">Enough power for even long trips. 10 min charge gives 5h playback.</p>
              </div>
            </div>

            <div className="rounded-xl bg-[#dbc9ff] p-10 text-[#543199]">
              <div className="space-y-6">
                <AppIcon className="h-10 w-10" name="noise_aware" />
                <h3 className="text-2xl font-bold">Dual Noise Sensor</h3>
                <p className="leading-relaxed text-[#543199]/80">The QN1 processor and dual sensors capture ambient noise and pass data to the HD Noise Cancelling Processor.</p>
              </div>
            </div>

            <div className="flex flex-col gap-8 rounded-xl bg-[#eff1f4] p-10 md:col-span-2 md:flex-row-reverse md:items-center">
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl font-bold">Speak-to-Chat</h3>
                <p className="leading-relaxed text-[#595c5e]">As soon as you speak to someone, Speak-to-Chat automatically stops the music and lets in ambient sound.</p>
              </div>
              <div className="flex-1 overflow-hidden rounded-lg">
                <Image alt="Smart Feature" className="h-full w-full object-cover" height={360} src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXGLquFIl72C5Vd0S0JhS6-ZuLhfDr1I_IY18_Ano56YDfD66n0hY2yfzrZqiAzwadAow2f4vXQoxSITljO1k8Hx3d2dzuyuSV9oZW-TZqvSVWH474PzwAHQyAXY9gQ-xdkkiH0uz49KjQIIW_Lg14oaPa9u92H4GvRPjwc7GNm2tbJAOSj9NwZBwBSLqz0kaf7iXMsrAGxCjru2KrVuevsLqZD-x6DSAzy_kRQLIf13ijVGxW0Dprg1XGzeeLlbV4EL6awcWfsfIK" width={640} />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-32">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Complete the Setup</h2>
              <p className="text-[#595c5e]">Handpicked items that pair perfectly with your choice.</p>
            </div>
            <button className="flex items-center gap-1 font-bold text-[#584db2] transition-all hover:gap-2" type="button">
              See All <AppIcon name="arrow_forward" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedItems.map((item) => (
              <div className="premium-shadow group cursor-pointer rounded-lg bg-white p-4" key={item.title}>
                <div className="mb-4 aspect-square overflow-hidden rounded-md bg-slate-100">
                  <Image alt={item.title} className="h-full w-full object-cover transition-transform group-hover:scale-110" height={280} src={item.image} width={280} />
                </div>
                <h4 className="font-bold text-[#2c2f31]">{item.title}</h4>
                <p className="mt-1 font-bold text-[#584db2]">{item.price}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-[#abadb0]/10 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-8 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-indigo-700">NUST Market</span>
          </div>
          <div className="flex gap-8 text-sm font-semibold text-[#595c5e]/60 md:gap-12">
            <a className="transition-colors hover:text-[#584db2]" href="#">
              Support
            </a>
            <a className="transition-colors hover:text-[#584db2]" href="#">
              Shipping Info
            </a>
            <a className="transition-colors hover:text-[#584db2]" href="#">
              Returns
            </a>
            <a className="transition-colors hover:text-[#584db2]" href="#">
              Privacy
            </a>
          </div>
          <p className="text-xs text-[#595c5e]/40">© 2024 NUST Market. All rights reserved.</p>
        </div>
      </footer>

      <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-slate-100 bg-white/80 px-4 pb-6 pt-3 shadow-[0_-10px_40px_rgba(88,77,178,0.08)] backdrop-blur-lg md:hidden">
        <button className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" type="button">
          <AppIcon name="home" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
        </button>
        <button className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" type="button">
          <AppIcon name="search" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Search</span>
        </button>
        <button className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" type="button">
          <AppIcon name="receipt_long" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Orders</span>
        </button>
        <button className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" type="button">
          <AppIcon name="person" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
        </button>
      </nav>
    </div>
  );
}
