import { ProductCard } from "@/components/marketplace/cards";
import { Card } from "@/components/ui/primitives";
import { products } from "@/mocks/data/products";

export default function FavoritesPage() {
  return (
    <div className="grid gap-6">
      <Card className="bg-[linear-gradient(160deg,rgba(255,255,255,0.98),rgba(244,238,255,0.95))]">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Saved</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Favorites that still feel worth coming back to.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-soft">
          Saved products and stores now sit in the same premium card rhythm as the rest of the marketplace.
        </p>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.slice(0, 3).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
