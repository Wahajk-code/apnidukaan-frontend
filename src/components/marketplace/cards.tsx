import Image from "next/image";
import Link from "next/link";

import { Badge, Card, PriceDisplay } from "@/components/ui/primitives";
import type { Product } from "@/domain/product/types";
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

export const ProductCard = ({ product }: { product: Product }) => (
  <Link className="block" href={`/products/${product.slug}`}>
    <Card className="overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0.96),var(--surface-low))] p-0">
      <div className="mx-3 mt-3 h-48 overflow-hidden rounded-[20px] bg-surface-low" style={{ position: "relative" }}>
        <Image alt={product.title} className="object-cover" fill sizes="(max-width: 768px) 100vw, 25vw" src={product.image} />
      </div>
      <div className="p-5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.24em] text-ink-soft">{product.category}</p>
          {product.badge ? <Badge>{product.badge}</Badge> : null}
        </div>
        <h3 className="mt-3 text-xl font-semibold leading-tight">{product.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-soft">{product.description}</p>
        <div className="mt-4">
          <PriceDisplay
            compareAt={product.originalPrice ? formatCurrency(product.originalPrice) : undefined}
            value={formatCurrency(product.price)}
          />
        </div>
      </div>
    </Card>
  </Link>
);

export const StoreCard = ({ store }: { store: Store }) => (
  <Link className="block" href={`/stores/${store.slug}`}>
    <Card className="overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0.95),var(--surface-low))] p-0">
      <div className="mx-3 mt-3 h-44 overflow-hidden rounded-[22px] bg-surface-low" style={{ position: "relative" }}>
        <Image alt={store.name} className="object-cover" fill sizes="(max-width: 768px) 100vw, 33vw" src={store.coverImage} />
      </div>
      <div className="p-5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold">{store.name}</h3>
          <Badge tone={store.isProfessional ? "secondary" : "default"}>
            {store.isProfessional ? "Professional" : "Individual"}
          </Badge>
        </div>
        <p className="mt-3 text-sm leading-6 text-ink-soft">{store.description}</p>
        <div className="mt-5 flex items-center justify-between text-sm">
          <span>{store.rating} rating</span>
          <span>{store.followers} followers</span>
        </div>
      </div>
    </Card>
  </Link>
);
