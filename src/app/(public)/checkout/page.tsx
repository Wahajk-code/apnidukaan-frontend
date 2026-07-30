"use client";

import { useState } from "react";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { APP_ROUTES } from "@/config/routes";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { formatCurrency } from "@/lib/utils/format-currency";
import { orderService } from "@/services/order.service";
import { ApiClientError } from "@/lib/api/http-error";

export default function CheckoutPage() {
  const { cart, storeId, clearCart } = useCart();
  const { pushToast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "bank_transfer">("cod");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [city, setCity] = useState("");
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (placedOrderId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf4ff] px-6 text-[#302950]">
        <div className="w-full max-w-xl rounded-[32px] bg-white p-10 shadow-[0_18px_44px_rgba(48,41,80,0.08)]">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#5e5680]">Success</p>
          <h1 className="mt-3 font-headline text-4xl font-extrabold tracking-tight md:text-5xl">Order placed</h1>
          <p className="mt-4 max-w-lg text-base leading-8 text-[#5e5680]">
            {paymentMethod === "cod"
              ? "Your order is confirmed for cash on delivery. The seller will contact you shortly."
              : "Your order is confirmed. Please complete your bank transfer and the seller will confirm receipt."}
          </p>
          <div className="mt-8 flex gap-4">
            <Link className="inline-flex rounded-full bg-gradient-to-br from-[#4546d7] to-[#9396ff] px-6 py-3 font-bold text-white" href={`${APP_ROUTES.orders}/${placedOrderId}`}>
              View order
            </Link>
            <Link className="inline-flex rounded-full border border-[#abadb0]/20 px-6 py-3 font-bold" href={APP_ROUTES.home}>
              Back to market
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!cart.items.length || !storeId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf4ff] px-6 text-[#302950]">
        <p>Your cart is empty.</p>
      </div>
    );
  }

  const canSubmit = fullName.trim().length > 0 && phone.trim().length > 0 && addressLine.trim().length > 0 && !isSubmitting;

  const handlePlaceOrder = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      const order = await orderService.checkout({
        storeId,
        items: cart.items.map((item) => ({ productId: item.productId, qty: item.quantity })),
        address: { fullName, phone, addressLine, city: city || undefined },
        paymentMethod
      });
      clearCart();
      setPlacedOrderId(order.id);
    } catch (err) {
      const message = err instanceof ApiClientError ? err.message : "Something went wrong. Please try again.";
      setError(message);
      pushToast({ title: "Order failed", description: message, tone: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf4ff] text-[#302950]">
      <header className="fixed top-0 z-50 flex h-16 w-full items-center justify-between bg-[#faf4ff]/80 px-6 shadow-[0_12px_32px_-4px_rgba(48,41,80,0.06)] backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link className="text-[#4546d7] transition-transform active:scale-95" href={APP_ROUTES.cart}>
            <AppIcon name="arrow_back" />
          </Link>
          <h1 className="font-headline text-xl font-bold tracking-tight">Apnidukaan</h1>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-28 pt-24 md:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#5e5680]">Cart & Checkout</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Complete your order</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="space-y-8">
            <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_44px_rgba(48,41,80,0.08)]">
              <div className="flex items-end justify-between">
                <h3 className="text-2xl font-extrabold tracking-tight">Your Cart</h3>
                <span className="rounded-full bg-[#ece4ff] px-3 py-1 text-sm font-medium text-[#5e5680]">{cart.totalItems} Items</span>
              </div>
              <div className="mt-6 space-y-4">
                {cart.items.map((item) => (
                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#f4eeff] px-4 py-4" key={item.productId}>
                    <div>
                      <h4 className="font-bold">{item.product.name}</h4>
                      <p className="text-sm text-[#5e5680]">Qty {item.quantity}</p>
                    </div>
                    <span className="font-bold text-[#4546d7]">{formatCurrency(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3 rounded-[24px] bg-[#eff1f4] p-5">
                <div className="flex justify-between text-sm text-[#5e5680]">
                  <span>Subtotal</span>
                  <span>{formatCurrency(cart.subtotal)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#b1a7d6]/20 pt-3">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-extrabold text-[#4546d7]">{formatCurrency(cart.subtotal)}</span>
                </div>
                <p className="text-xs text-[#5e5680]">Shipping fee is added by the seller and shown on your order confirmation.</p>
              </div>
            </div>

            <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_44px_rgba(48,41,80,0.08)]">
              <h3 className="text-2xl font-extrabold tracking-tight">Delivery Details</h3>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2">
                  <label className="ml-1 text-xs font-bold uppercase tracking-widest text-[#5e5680]" htmlFor="full-name">
                    Full Name
                  </label>
                  <input
                    className="h-14 w-full rounded-xl bg-[#faf4ff] px-5 outline-none ring-1 ring-[#b1a7d6]/20 transition-all focus:ring-2 focus:ring-[#4546d7]"
                    id="full-name"
                    onChange={(event) => setFullName(event.target.value)}
                    value={fullName}
                  />
                </div>
                <div className="space-y-2">
                  <label className="ml-1 text-xs font-bold uppercase tracking-widest text-[#5e5680]" htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    className="h-14 w-full rounded-xl bg-[#faf4ff] px-5 outline-none ring-1 ring-[#b1a7d6]/20 transition-all focus:ring-2 focus:ring-[#4546d7]"
                    id="phone"
                    onChange={(event) => setPhone(event.target.value)}
                    value={phone}
                  />
                </div>
                <div className="space-y-2">
                  <label className="ml-1 text-xs font-bold uppercase tracking-widest text-[#5e5680]" htmlFor="city">
                    City (optional)
                  </label>
                  <input
                    className="h-14 w-full rounded-xl bg-[#faf4ff] px-5 outline-none ring-1 ring-[#b1a7d6]/20 transition-all focus:ring-2 focus:ring-[#4546d7]"
                    id="city"
                    onChange={(event) => setCity(event.target.value)}
                    value={city}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="ml-1 text-xs font-bold uppercase tracking-widest text-[#5e5680]" htmlFor="address">
                    Address / Hostel details
                  </label>
                  <input
                    className="h-14 w-full rounded-xl bg-[#faf4ff] px-5 outline-none ring-1 ring-[#b1a7d6]/20 transition-all focus:ring-2 focus:ring-[#4546d7]"
                    id="address"
                    onChange={(event) => setAddressLine(event.target.value)}
                    value={addressLine}
                  />
                </div>
              </div>
            </div>
          </section>

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_44px_rgba(48,41,80,0.08)]">
              <h3 className="text-2xl font-extrabold tracking-tight">Payment Method</h3>
              <div className="mt-6 grid gap-3">
                {[
                  { icon: "payments", label: "Cash on Delivery", description: "Pay when you receive items", value: "cod" as const },
                  { icon: "account_balance", label: "Bank Transfer", description: "Direct transfer to seller", value: "bank_transfer" as const }
                ].map((option) => (
                  <label
                    className={`flex cursor-pointer items-center rounded-2xl bg-[#faf4ff] p-4 ring-1 transition-all ${
                      paymentMethod === option.value ? "bg-[#4546d7]/[0.05] ring-2 ring-[#4546d7]" : "ring-[#b1a7d6]/20"
                    }`}
                    key={option.value}
                  >
                    <input checked={paymentMethod === option.value} className="hidden" name="payment" onChange={() => setPaymentMethod(option.value)} type="radio" />
                    <div className="flex w-full items-center gap-4">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full ${option.value === "cod" ? "bg-[#006384]/10 text-[#006384]" : "bg-[#4546d7]/10 text-[#4546d7]"}`}>
                        <AppIcon name={option.icon as "payments" | "account_balance"} />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold">{option.label}</p>
                        <p className="text-xs text-[#5e5680]">{option.description}</p>
                      </div>
                      {paymentMethod === option.value ? <AppIcon className="text-[#4546d7]" name="check_circle" /> : null}
                    </div>
                  </label>
                ))}
              </div>

              {error ? <p className="mt-4 text-sm font-medium text-red-600">{error}</p> : null}

              <button
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-br from-[#4546d7] to-[#9396ff] py-4 text-lg font-extrabold text-white shadow-[0_12px_32px_-4px_rgba(69,70,215,0.3)] transition-all active:scale-[0.98] disabled:opacity-60"
                disabled={!canSubmit}
                onClick={() => void handlePlaceOrder()}
                type="button"
              >
                {isSubmitting ? "Placing order…" : "Place Order"}
                <AppIcon name="arrow_forward" />
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
