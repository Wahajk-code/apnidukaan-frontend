import { ProductCard } from "@/components/marketplace/cards";
import { Card } from "@/components/ui/primitives";
import { products } from "@/mocks/data/products";

export default function AdminProductsPage() {
  return (
    <div className="grid gap-6">
      <Card className="bg-[linear-gradient(160deg,rgba(255,255,255,0.98),rgba(244,238,255,0.95))]">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink-soft">Product Moderation</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">A clearer view into every live listing.</h1>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
