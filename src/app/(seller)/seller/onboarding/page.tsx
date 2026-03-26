import Image from "next/image";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { APP_ROUTES } from "@/config/routes";

export default function SellerOnboardingPage() {
  return (
    <div className="min-h-screen bg-[#f5f6f9] text-[#2c2f31] antialiased selection:bg-[#9e93fe] selection:text-[#1d0179]">
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between bg-white/70 px-8 py-4 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eff1f4] text-[#2c2f31] transition-all hover:bg-[#e0e3e6]" href={APP_ROUTES.sellerDashboard}>
            <AppIcon name="arrow_back" />
          </Link>
          <div className="flex items-center gap-2">
            <Image
              alt="Logo"
              className="h-8 w-auto"
              height={32}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDW_lrw1tzAaVi9d3KOmrbcY0d8abnpkYBCjndlRxjnP1frDbtrpeDPuV13tmC3ibrZhrFuOKCf6NKICs65ISwd5f1R5MuTY42cg4ACzSnnsJseGxnDt0LeK1-Ll0dnACnQOz8RuF_HkJ1g4mRjP-Kc6ytjMwTbZt-Hw7QlmhuqZrOGJUf0fvjfO5IRlfjq_ahUgCzgzOgJibcvWDjXfKhlX8D9y1zawjbWPfP9Srgr9-OC7T_LOxTu7aAP_tF5Wz-PrIwU1l3CgeCf"
              width={64}
            />
            <span className="font-headline text-2xl font-bold tracking-tight text-[#584db2]">NUST Market</span>
          </div>
        </div>
        <div className="hidden items-center gap-2 rounded-full bg-[#eff1f4] px-4 py-2 md:flex">
          <span className="text-sm font-semibold text-[#584db2]">Setup in progress</span>
          <div className="h-2 w-2 animate-pulse rounded-full bg-[#584db2]" />
        </div>
      </nav>

      <main className="flex min-h-screen flex-col items-center justify-center px-4 pb-12 pt-24">
        <div className="mb-12 w-full max-w-2xl px-6">
          <div className="mb-4 flex justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-[#584db2]">Step 03 / 04</span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#75777a]">Layout Selection</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#dadde1]">
            <div className="h-full w-3/4 rounded-full bg-[linear-gradient(135deg,#584db2,#9e93fe)]" />
          </div>
        </div>

        <div className="grid w-full max-w-5xl grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-lg border border-[#584db2]/5 bg-[#9e93fe]/10 p-8">
              <AppIcon className="mb-4 h-10 w-10 text-[#584db2]" name="auto_awesome" />
              <h1 className="mb-4 font-headline text-3xl font-extrabold tracking-tight">Let&apos;s craft your store&apos;s vibe.</h1>
              <p className="mb-6 leading-relaxed text-[#595c5e]">
                Your shop template defines how customers interact with your products. Choose a layout that reflects your personal brand.
              </p>
              <div className="flex flex-col gap-4">
                {["Store name confirmed", "Instagram linked"].map((item) => (
                  <div className="flex items-center gap-3" key={item}>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
                      <AppIcon className="h-4 w-4 text-[#584db2]" name="check" />
                    </div>
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-lg bg-white p-6 shadow-sm">
              <div className="h-12 w-12 overflow-hidden rounded-full bg-[#e0e3e6]">
                <Image
                  alt="User Avatar"
                  className="h-full w-full object-cover"
                  height={48}
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv2QSfo4yu7OLJo8tEVpbqXe8KIPxIIzy-0dv8RZSBr7blQbqtFuqv5SAakuFKM1tOTRV3ZqMDf9xhOTHKkfwZEOxXVM_1L2qOxrJY09z5cJojSJ78GoFEGKwS_e17aDt2LNH7dTVcNhgGytj1bdTwZBPg3aOLAk4cfFR0Qpz2pfIdgBBcTXe9QMlvqAPIQCb5rwPvrT_czB5CowNAN2v6axYroqoyxQdBN_rq1K_bNXHZIuJ31mT0OACPFPObMqAASr0L_ZnZsiGU"
                  width={48}
                />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-tighter text-[#75777a]">Onboarding Buddy</p>
                <p className="text-sm font-medium">&quot;Templates can be changed anytime later!&quot;</p>
              </div>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg border border-white/40 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
              <div className="flex gap-8">
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#75777a]">Store Identity</p>
                  <p className="text-lg font-bold">Neon Thrift Co.</p>
                </div>
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#75777a]">Social Handle</p>
                  <p className="text-lg font-bold text-[#584db2]">@neonthrift_nust</p>
                </div>
              </div>
              <button className="rounded-full bg-[#584db2]/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#584db2] transition-colors hover:bg-[#584db2]/10" type="button">
                Edit Details
              </button>
            </div>

            <div className="rounded-xl bg-white p-8 shadow-sm">
              <div className="mb-8">
                <h2 className="mb-2 text-xl font-bold">Pick a visual layout</h2>
                <p className="text-sm text-[#595c5e]">Select the best way to showcase your items.</p>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {[
                  { title: "The Bento Grid", subtitle: "Modern & High-energy", selected: true },
                  { title: "Editorial Scroll", subtitle: "Clean & Minimalist", selected: false }
                ].map((template, index) => (
                  <label
                    className={`block cursor-pointer overflow-hidden rounded-lg border-4 bg-[#eff1f4] transition-all hover:scale-[1.02] ${
                      template.selected ? "border-[#584db2]" : "border-transparent"
                    }`}
                    key={template.title}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#e0e3e6] p-4">
                      <div className="h-full w-full rounded-md bg-white p-4">
                        {index === 0 ? (
                          <div className="flex h-full flex-col gap-2">
                            <div className="h-4 w-1/2 rounded bg-[#e6e8ec]" />
                            <div className="grid flex-grow grid-cols-3 gap-2">
                              {Array.from({ length: 6 }, (_, gridIndex) => (
                                <div className="rounded-md bg-[#584db2]/10" key={gridIndex} />
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="flex h-full flex-col gap-4">
                            <div className="h-24 rounded-md bg-[#584db2]/10" />
                            <div className="flex flex-col gap-2">
                              <div className="h-4 w-2/3 rounded bg-[#e6e8ec]" />
                              <div className="h-12 w-full rounded bg-[#eff1f4]" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-white p-4">
                      <div>
                        <p className="text-sm font-bold">{template.title}</p>
                        <p className="text-xs text-[#595c5e]">{template.subtitle}</p>
                      </div>
                      {template.selected ? <AppIcon className="text-[#584db2]" name="check_circle" /> : null}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button className="px-8 py-4 text-sm font-bold uppercase tracking-widest text-[#75777a] transition-colors hover:text-[#2c2f31]" type="button">
                Save Draft
              </button>
              <Link className="flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#584db2,#9e93fe)] px-12 py-4 font-bold text-[#f5f0ff] shadow-lg shadow-[#584db2]/20 transition-all hover:scale-105 active:scale-95" href={APP_ROUTES.sellerStore}>
                Next Step
                <AppIcon name="chevron_right" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <div className="pointer-events-none fixed left-[-10%] top-[-10%] -z-10 h-[40%] w-[40%] rounded-full bg-[#584db2]/5 blur-[120px]" />
      <div className="pointer-events-none fixed bottom-[-10%] right-[-10%] -z-10 h-[30%] w-[30%] rounded-full bg-[#dbc9ff]/20 blur-[100px]" />
    </div>
  );
}
