import { Card, EmptyState, StatusPill } from "@/components/ui/primitives";

export const DashboardMetricGrid = ({
  items
}: {
  items: Array<{ label: string; value: string }>;
}) => (
  <div className="grid gap-4 md:grid-cols-3">
    {items.map((item) => (
      <Card className="bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,238,255,0.95))]" key={item.label}>
        <p className="text-[11px] uppercase tracking-[0.24em] text-ink-soft">{item.label}</p>
        <p className="mt-4 text-3xl font-semibold">{item.value}</p>
      </Card>
    ))}
  </div>
);

export const PlaceholderPanel = ({
  title,
  description
}: {
  title: string;
  description: string;
}) => <EmptyState description={description} title={title} />;

export const DataList = ({
  rows
}: {
  rows: Array<{ title: string; subtitle: string; status: string }>;
}) => (
  <Card className="grid gap-4 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,238,255,0.95))]">
    {rows.map((row) => (
      <div className="flex items-center justify-between gap-3 rounded-[22px] bg-white/82 p-4 shadow-ambient" key={row.title}>
        <div>
          <p className="font-semibold">{row.title}</p>
          <p className="text-sm text-ink-soft">{row.subtitle}</p>
        </div>
        <StatusPill status={row.status} />
      </div>
    ))}
  </Card>
);
