import { AuthGuard, RoleGuard } from "@/components/feedback/guards";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { adminNavItems } from "@/config/nav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <RoleGuard roles={["admin"]}>
        <DashboardShell navItems={adminNavItems} title="Admin Console">
          {children}
        </DashboardShell>
      </RoleGuard>
    </AuthGuard>
  );
}
