import { Card, EmptyState } from "@/components/ui/primitives";

export default function FavoritesPage() {
  return (
    <div className="grid gap-6">
      <Card className="bg-[linear-gradient(160deg,rgba(255,255,255,0.98),rgba(244,238,255,0.95))]">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Saved</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Favorites that still feel worth coming back to.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-soft">Save products while you shop and they will show up here.</p>
      </Card>

      <EmptyState description="Nothing saved yet." title="No favorites yet" />
    </div>
  );
}
