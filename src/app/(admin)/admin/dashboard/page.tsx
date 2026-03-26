import { Card } from "@/components/ui/primitives";
import { adminService } from "@/services/admin.service";

export default async function AdminDashboardPage() {
  const stats = await adminService.getDashboard();

  return (
    <div className="grid gap-6">
      <Card className="bg-[linear-gradient(135deg,#2c2f31,#584db2)] p-8 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">Admin Console</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Moderation with a denser, clearer overview.</h1>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Pending sellers", value: `${stats.pendingSellers}` },
          { label: "Flagged products", value: `${stats.flaggedProducts}` },
          { label: "Live orders", value: `${stats.liveOrders}` }
        ].map((metric) => (
          <Card className="bg-white" key={metric.label}>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink-soft">{metric.label}</p>
            <p className="mt-4 text-3xl font-extrabold tracking-tight">{metric.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Queue Health</p>
          <div className="mt-5 grid gap-3">
            {[
              "Seller approvals are moving within target response time.",
              "One product requires a closer moderation pass.",
              "Live order volume is steady across the marketplace."
            ].map((item) => (
              <div className="rounded-[20px] bg-surface-low/80 px-4 py-4 text-sm font-medium" key={item}>
                {item}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Admin Notes</p>
          <div className="mt-5 grid gap-3">
            {[
              "Review new stationery seller documents.",
              "Escalate one flagged electronics listing.",
              "Prepare weekly moderation summary."
            ].map((item) => (
              <div className="rounded-[20px] bg-white/80 px-4 py-4 shadow-ambient" key={item}>
                <p className="font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
