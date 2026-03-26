import { AuthGuard, RoleGuard } from "@/components/feedback/guards";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { buyerNavItems } from "@/config/nav";

export default function BuyerLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <RoleGuard roles={["buyer", "seller", "admin"]}>
        <DashboardShell navItems={buyerNavItems} title="Buyer Area">
          {children}
        </DashboardShell>
      </RoleGuard>
    </AuthGuard>
  );
}
