import { Card, StatusPill } from "@/components/ui/primitives";
import { stores } from "@/mocks/data/stores";

export default function AdminSellersPage() {
  return (
    <div className="grid gap-6">
      <Card className="bg-[linear-gradient(160deg,rgba(255,255,255,0.98),rgba(244,238,255,0.95))]">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Seller Moderation</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Every storefront, reviewed with context.</h1>
      </Card>

      <div className="grid gap-4">
        {stores.map((store) => (
          <Card className="bg-white" key={store.id}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink-soft">{store.category}</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">{store.name}</h2>
                <p className="mt-2 text-sm text-ink-soft">{store.ownerName}</p>
              </div>
              <div className="flex flex-col items-start gap-3 md:items-end">
                <StatusPill status={store.status} />
                <p className="text-sm text-ink-soft">{store.followers} followers</p>
              </div>
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-ink-soft">{store.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
