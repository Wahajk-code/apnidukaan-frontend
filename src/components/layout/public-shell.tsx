"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { AppIcon } from "@/components/layout/icon";
import { APP_ROUTES } from "@/config/routes";

const desktopNav = [
  { label: "Home", href: APP_ROUTES.home, active: true },
  { label: "Explore", href: `${APP_ROUTES.categories}/stationery` },
  { label: "Featured", href: `${APP_ROUTES.stores}/studio-sadaf` },
  { label: "Community", href: APP_ROUTES.about }
];

const footerColumns = [
  {
    title: "Marketplace",
    links: ["All Products", "Top Sellers", "Student Discounts", "Gift Cards"]
  },
  {
    title: "Support",
    links: ["Help Center", "Safety Guidelines", "Shipping Info", "Dispute Resolution"]
  }
];

const immersiveMatchers = ["/products/", "/stores/"];
const immersiveRoutes = [APP_ROUTES.cart, APP_ROUTES.checkout];

export const PublicShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isImmersive =
    immersiveRoutes.includes(pathname as (typeof immersiveRoutes)[number]) ||
    immersiveMatchers.some((segment) => pathname.startsWith(segment));

  if (isImmersive) {
    return <div className="min-h-screen bg-[#faf4ff] text-[#302950] selection:bg-[#9396ff] selection:text-[#0b0081]">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-[#f5f6f9] text-[#2c2f31] selection:bg-[#9e93fe]">
      <nav className="fixed top-0 z-50 w-full bg-white/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(88,77,178,0.05)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <div className="flex items-center gap-4 md:gap-8">
          <Link className="flex items-center gap-2" href={APP_ROUTES.home}>
            <Image
              alt="ApniDukaan Logo"
              className="h-10 w-10 rounded-2xl object-cover"
              height={40}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuChSlhmDMHV19JQ2laBJIb1N_b-_zVp_DcnW20zeKcBGhTK5b4rGyBPjwSMxdPraL5ZcwRHjNbivnVJk2plMpmOjN5ctJIoQxdNATdFkYTrvUcFFyoyaCYMoQRCUL7G7tlTk-78yxrBoxki3ZaiOsqEg1rOVmZ0hw8-icy0ucTy1oKwHYMveB9jx_MrKHePFw7Fm333ajdcR71I6dvagymS5--6orAM0B2kh9LkVIEHk5QTDmTU78Zzu75JN5qVcuzkEmkxtHziOFHX"
              width={40}
            />
            <span className="text-xl font-bold tracking-tight text-[#584db2] md:text-2xl">ApniDukaan</span>
          </Link>
          <div className="hidden w-80 items-center rounded-full bg-[#eff1f4] px-4 py-2 transition-all focus-within:ring-2 focus-within:ring-[#584db2]/20 md:flex">
            <AppIcon className="mr-2 text-[#75777a]" name="search" />
            <input
              className="w-full border-none bg-transparent text-sm placeholder:text-[#abadb0] focus:outline-none"
              placeholder="Search curated items..."
              type="text"
            />
          </div>
        </div>
        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          {desktopNav.map((item) => (
            <Link
              className={
                item.active
                  ? "border-b-2 border-[#584db2] pb-1 font-bold text-[#584db2]"
                  : "text-slate-600 transition-colors duration-200 hover:text-[#584db2]"
              }
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <Link className="rounded-full p-2 text-[#2c2f31] transition-colors hover:text-[#584db2]" href={APP_ROUTES.cart}>
            <AppIcon name="shopping_cart" />
          </Link>
          <Link className="rounded-full p-2 text-[#2c2f31] transition-colors hover:text-[#584db2]" href={APP_ROUTES.login}>
            <AppIcon name="account_circle" />
          </Link>
        </div>
      </div>
      </nav>
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-24 md:px-8">{children}</main>
      <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around rounded-t-[2rem] border-t border-slate-100 bg-white/80 px-4 pb-6 pt-3 shadow-[0_-10px_40px_rgba(88,77,178,0.08)] backdrop-blur-lg md:hidden">
      <Link className="flex flex-col items-center justify-center rounded-2xl bg-indigo-50 px-5 py-2 text-indigo-700" href={APP_ROUTES.home}>
        <AppIcon name="home" />
        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider">Home</span>
      </Link>
      <Link className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" href={`${APP_ROUTES.categories}/stationery`}>
        <AppIcon name="search" />
        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider">Search</span>
      </Link>
      <Link className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" href={APP_ROUTES.orders}>
        <AppIcon name="receipt_long" />
        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider">Orders</span>
      </Link>
      <Link className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" href={APP_ROUTES.login}>
        <AppIcon name="person" />
        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider">Profile</span>
      </Link>
      </nav>
      <footer className="border-t border-[#e6e8ec] bg-white py-16 px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Image
              alt="Logo"
              className="h-8 w-8 rounded-xl object-cover"
              height={32}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE50Np82B-hKJdtiYS3cWmp7mEvwofn4CNX-v8a7uqI8bYlGtx-CWNmRbKrcwVBQ6eYbCizhMRchaoKVfCeMSN_rjpRyeOsDN72F-wXuUAaxOwFJzQXy6XEYoTljfsz0YMP3TwTCOkk34-c0PAVLkBcBgcYfVg-Z0F8EO7AFrgVKB6UoYnHhWGGGzH-FTgbhF24PGBF31H9dUGM-74xFayKExjgtlremzeTmLysTGCXnARG_JKcRSNTUsm9PVyAVWG59efVUICxMIq"
              width={32}
            />
            <span className="text-xl font-bold tracking-tight text-[#584db2]">ApniDukaan</span>
          </div>
          <p className="text-sm leading-relaxed text-[#595c5e]">
            The premier destination for the campus community to discover, buy, and sell curated goods.
          </p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title}>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#584db2]">{column.title}</h4>
            <ul className="space-y-4 text-sm text-[#595c5e]">
              {column.links.map((link) => (
                <li key={link}>
                  <a className="transition-colors hover:text-[#584db2]" href="#">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#584db2]">Connect</h4>
          <div className="flex gap-4">
            <a className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e6e8ec] transition-colors hover:bg-[#584db2]/10" href="#">
              <AppIcon className="h-4 w-4" name="share" />
            </a>
            <a className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e6e8ec] transition-colors hover:bg-[#584db2]/10" href="#">
              <AppIcon className="h-4 w-4" name="camera" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-[#e6e8ec] pt-8 md:flex-row">
        <p className="text-xs text-[#595c5e]">© 2024 ApniDukaan. Not affiliated with any official university administration.</p>
        <div className="flex gap-8 text-xs font-medium text-[#595c5e]">
          <a className="hover:text-[#584db2]" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-[#584db2]" href="#">
            Terms of Service
          </a>
          <a className="hover:text-[#584db2]" href="#">
            Cookie Policy
          </a>
        </div>
      </div>
      </footer>
    </div>
  );
};
