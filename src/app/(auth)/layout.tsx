import { GuestOnlyGuard } from "@/components/feedback/guards";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <GuestOnlyGuard>
      <main className="min-h-screen">{children}</main>
    </GuestOnlyGuard>
  );
}
