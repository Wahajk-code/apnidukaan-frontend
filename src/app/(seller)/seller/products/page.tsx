import { ProductCard } from "@/components/marketplace/cards";
import { products } from "@/mocks/data/products";

export default function SellerProductsPage() {
  return <div className="grid gap-4 md:grid-cols-2">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
