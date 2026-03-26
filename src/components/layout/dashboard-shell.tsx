"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Breadcrumb } from "@/components/ui/primitives";
import { APP_ROUTES } from "@/config/routes";

export const DashboardShell = ({
  title,
  navItems,
  children
}: {
  title: string;
  navItems: Array<{ href: string; label: string }>;
  children: React.ReactNode;
}) => {
  const pathname = usePathname();

  if (pathname === APP_ROUTES.sellerDashboard) {
    return <div className="min-h-screen bg-[#faf4ff] text-[#302950]">{children}</div>;
  }

  return (
    <div className="container-shell grid gap-6 py-6 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="rounded-[28px] bg-white p-5 shadow-card">
        <p className="editorial-title text-2xl font-semibold">{title}</p>
        <nav className="mt-6 grid gap-2">
          {navItems.map((item) => (
            <Link className="rounded-2xl px-4 py-3 text-sm text-ink-soft transition hover:bg-surface-low hover:text-ink" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <section className="grid gap-6">
        <div className="rounded-[28px] bg-white p-5 shadow-card">
          <Breadcrumb items={[{ label: "ApniDukaan" }, { label: title }]} />
        </div>
        {children}
      </section>
    </div>
  );
};
