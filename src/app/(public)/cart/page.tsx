"use client";

import Image from "next/image";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { APP_ROUTES } from "@/config/routes";
import { useCart } from "@/hooks/use-cart";
import { formatCurrency } from "@/lib/utils/format-currency";

export default function CartPage() {
  const { cart, updateItem } = useCart();

  if (!cart.items.length) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf4ff] px-6 text-[#302950]">
        <div className="w-full max-w-lg rounded-[28px] bg-white p-10 text-center shadow-[0_20px_48px_rgba(48,41,80,0.08)]">
          <h2 className="font-headline text-3xl font-bold">Nothing in your cart yet</h2>
          <p className="mt-4 text-sm leading-7 text-[#5e5680]">Your cart is empty, but the marketplace is full of tempting finds.</p>
          <Link className="mt-6 inline-flex rounded-full bg-gradient-to-br from-[#4546d7] to-[#9396ff] px-6 py-3 font-bold text-white" href={APP_ROUTES.home}>
            Explore marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf4ff] text-[#302950]">
      <header className="fixed top-0 left-0 z-50 flex h-16 w-full items-center justify-between bg-[#faf4ff]/80 px-6 shadow-[0_12px_32px_-4px_rgba(48,41,80,0.06)] backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link className="text-[#4546d7] transition-transform active:scale-95" href={APP_ROUTES.home}>
            <AppIcon name="arrow_back" />
          </Link>
          <h1 className="font-headline text-xl font-bold tracking-tight">Apnidukaan</h1>
        </div>
        <button className="rounded-full p-2 text-[#5e5680] transition-colors hover:bg-[#e6deff]/50" type="button">
          <AppIcon name="search" />
        </button>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-28 pt-24 md:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#5e5680]">Cart & Checkout</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Your Cart</h2>
          <p className="mt-3 text-base leading-8 text-[#5e5680]">Review each item before you move into the checkout flow.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="space-y-4">
            {cart.items.map((item) => (
              <div className="flex items-center gap-4 rounded-[28px] bg-white p-5 shadow-[0_12px_30px_rgba(48,41,80,0.05)] md:gap-6 md:p-6" key={item.productId}>
                <Image alt={item.product.title} className="h-24 w-24 rounded-[20px] object-cover md:h-28 md:w-28" height={112} src={item.product.image} width={112} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#5e5680]">{item.product.category}</p>
                      <h3 className="mt-2 text-xl font-bold">{item.product.title}</h3>
                      <p className="mt-2 text-sm text-[#5e5680]">{item.product.badge ?? "Campus delivery ready"}</p>
                    </div>
                    <span className="text-xl font-extrabold text-[#4546d7]">{formatCurrency(item.product.price)}</span>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3 rounded-xl bg-[#f4eeff] px-3 py-2">
                      <button aria-label="Decrease quantity" onClick={() => updateItem(item.productId, Math.max(0, item.quantity - 1))} type="button">
                        <AppIcon className="h-4 w-4" name="remove" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <button aria-label="Increase quantity" onClick={() => updateItem(item.productId, item.quantity + 1)} type="button">
                        <AppIcon className="h-4 w-4" name="add" />
                      </button>
                    </div>
                    <button className="rounded-full border border-[#abadb0]/20 px-4 py-2 text-sm font-semibold text-[#5e5680] transition-colors hover:bg-[#eff1f4]" onClick={() => updateItem(item.productId, 0)} type="button">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_44px_rgba(48,41,80,0.08)]">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#5e5680]">Summary</p>
              <h3 className="mt-3 text-3xl font-extrabold tracking-tight">Order Summary</h3>
              <div className="mt-6 space-y-4">
                {cart.items.map((item) => (
                  <div className="flex items-center justify-between rounded-2xl bg-[#f4eeff] px-4 py-3 text-sm" key={item.productId}>
                    <span className="max-w-[12rem]">{item.product.title}</span>
                    <span className="font-semibold">{formatCurrency(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3 rounded-[24px] bg-[#eff1f4] p-5">
                <div className="flex justify-between text-sm text-[#5e5680]">
                  <span>Subtotal</span>
                  <span>{formatCurrency(cart.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-[#5e5680]">
                  <span>Delivery (Campus)</span>
                  <span className="font-medium text-[#006384]">Free</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#b1a7d6]/20 pt-3">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-extrabold text-[#4546d7]">{formatCurrency(cart.subtotal)}</span>
                </div>
              </div>
              <Link
                className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-br from-[#4546d7] to-[#9396ff] py-4 text-lg font-extrabold text-white shadow-[0_12px_32px_-4px_rgba(69,70,215,0.3)] transition-all active:scale-[0.98]"
                href={APP_ROUTES.checkout}
              >
                Continue to checkout
                <AppIcon name="arrow_forward" />
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
