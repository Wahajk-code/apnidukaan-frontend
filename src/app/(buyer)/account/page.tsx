import { Card } from "@/components/ui/primitives";

const metrics = [
  { label: "Orders placed", value: "12" },
  { label: "Favorite stores", value: "8" },
  { label: "Campus savings", value: "PKR 4,200" }
];

export default function AccountPage() {
  return (
    <div className="grid gap-6">
      <Card className="overflow-hidden bg-[linear-gradient(135deg,#584db2,#9e93fe)] p-8 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">Buyer Overview</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Everything you love on campus, in one place.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">
          This overview keeps your orders, saved shops, and account progress within the same premium visual rhythm as the Stitch exports.
        </p>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <Card className="bg-white" key={metric.label}>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink-soft">{metric.label}</p>
            <p className="mt-4 text-3xl font-extrabold tracking-tight">{metric.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Profile Progress</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight">Your buyer space is almost fully tuned.</h2>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-[rgba(147,150,255,0.18)]">
            <div className="h-full w-[78%] rounded-full bg-[linear-gradient(135deg,#584db2,#9e93fe)]" />
          </div>
          <div className="mt-6 grid gap-3">
            {["Delivery details saved", "Favorite collections curated", "Notifications enabled"].map((item) => (
              <div className="rounded-[20px] bg-surface-low/80 px-4 py-3 text-sm font-medium" key={item}>
                {item}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Quick Actions</p>
          <div className="mt-5 grid gap-3">
            {[
              "Track a recent order",
              "Review saved products",
              "Update campus delivery location"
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
