import Image from "next/image";
import Link from "next/link";

import { Badge, Card, PriceDisplay } from "@/components/ui/primitives";
import { primaryImageUrl, type Product } from "@/domain/product/types";
import type { Store } from "@/domain/store/types";
import { formatCurrency } from "@/lib/utils/format-currency";

export const CategoryCard = ({
  title,
  description,
  href,
  image
}: {
  title: string;
  description: string;
  href: string;
  image?: string;
}) => (
  <Link className="block" href={href}>
    <Card className="h-full overflow-hidden bg-[linear-gradient(180deg,var(--surface-low),rgba(255,255,255,0.95))] p-0">
      <div className="mx-3 mt-3 h-36 overflow-hidden rounded-[20px] bg-surface-low" style={{ position: "relative" }}>
        {image ? (
          <Image alt={title} className="object-cover" fill sizes="(max-width: 768px) 100vw, 25vw" src={image} />
        ) : null}
      </div>
      <div className="p-6 pt-4">
        <p className="text-[11px] uppercase tracking-[0.3em] text-ink-soft">Curated</p>
        <h3 className="editorial-title mt-4 text-[1.75rem] font-semibold leading-none">{title}</h3>
        <p className="mt-3 max-w-[18rem] text-sm leading-6 text-ink-soft">{description}</p>
      </div>
    </Card>
  </Link>
);

export const ProductCard = ({ product, storeHandle }: { product: Product; storeHandle: string }) => {
  const image = primaryImageUrl(product);

  return (
    <Link className="block" href={`/stores/${storeHandle}/products/${product.slug}`}>
      <Card className="overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0.96),var(--surface-low))] p-0">
        <div className="mx-3 mt-3 h-48 overflow-hidden rounded-[20px] bg-surface-low" style={{ position: "relative" }}>
          {image ? <Image alt={product.name} className="object-cover" fill sizes="(max-width: 768px) 100vw, 25vw" src={image} /> : null}
        </div>
        <div className="p-5 pt-4">
          {product.stock <= 0 ? <Badge tone="warning">Out of stock</Badge> : null}
          <h3 className="mt-3 text-xl font-semibold leading-tight">{product.name}</h3>
          {product.description ? <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-soft">{product.description}</p> : null}
          <div className="mt-4">
            <PriceDisplay
              compareAt={product.compareAtPrice ? formatCurrency(product.compareAtPrice) : undefined}
              value={formatCurrency(product.price)}
            />
          </div>
        </div>
      </Card>
    </Link>
  );
};

export const StoreCard = ({ store }: { store: Store }) => (
  <Link className="block" href={`/stores/${store.handle}`}>
    <Card className="overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0.95),var(--surface-low))] p-0">
      <div className="p-5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold">{store.name}</h3>
          <Badge tone={store.status === "active" ? "success" : "default"}>{store.status}</Badge>
        </div>
        {store.description ? <p className="mt-3 text-sm leading-6 text-ink-soft">{store.description}</p> : null}
      </div>
    </Card>
  </Link>
);
