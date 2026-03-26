import { AuthGuard, RoleGuard } from "@/components/feedback/guards";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { sellerNavItems } from "@/config/nav";

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <RoleGuard roles={["seller", "admin"]}>
        <DashboardShell navItems={sellerNavItems} title="Seller Studio">
          {children}
        </DashboardShell>
      </RoleGuard>
    </AuthGuard>
  );
}
