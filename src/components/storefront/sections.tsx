import Image from "next/image";

import { ProductCard } from "@/components/marketplace/cards";
import type { Product } from "@/domain/product/types";
import type {
  AboutSectionProps,
  FooterSectionProps,
  HeroSectionProps,
  ProductGridSectionProps,
  StoreSection
} from "@/domain/store/layout-types";

export const HeroSection = ({ section, storeName }: { section: StoreSection<HeroSectionProps>; storeName: string }) => {
  if (!section.visible) return null;
  const { imageUrl, heading, subheading, ctaLabel, ctaHref } = section.props;

  return (
    <section className="relative overflow-hidden rounded-xl bg-[#eff1f4]">
      {imageUrl ? (
        <div className="relative h-[280px] w-full md:h-[400px]">
          <Image alt={storeName} className="object-cover" fill priority sizes="(max-width: 768px) 100vw, 1120px" src={imageUrl} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      ) : null}
      <div className="p-8 md:p-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#2c2f31] md:text-5xl">{heading ?? storeName}</h1>
        {subheading ? <p className="mt-3 max-w-xl text-base leading-7 text-[#595c5e]">{subheading}</p> : null}
        {ctaLabel && ctaHref ? (
          <a
            className="mt-6 inline-flex rounded-full bg-gradient-to-br from-[#584db2] to-[#9e93fe] px-8 py-3 font-bold text-white shadow-lg shadow-[#584db2]/20"
            href={ctaHref}
          >
            {ctaLabel}
          </a>
        ) : null}
      </div>
    </section>
  );
};

export const ProductGridSection = ({
  section,
  products,
  storeHandle
}: {
  section: StoreSection<ProductGridSectionProps>;
  products: Product[];
  storeHandle: string;
}) => {
  if (!section.visible) return null;

  return (
    <section id="products">
      <h2 className="mb-8 text-3xl font-extrabold tracking-tight">{section.props.heading ?? "Products"}</h2>
      {products.length ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} storeHandle={storeHandle} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-[#595c5e]">No products yet — check back soon.</p>
      )}
    </section>
  );
};

export const AboutSection = ({ section }: { section: StoreSection<AboutSectionProps> }) => {
  if (!section.visible) return null;
  const { heading, body, imageUrl } = section.props;
  if (!body && !imageUrl) return null;

  return (
    <section className="grid grid-cols-1 gap-8 md:grid-cols-12">
      <div className="space-y-4 md:col-span-7">
        <h3 className="text-2xl font-bold tracking-tight">{heading ?? "About"}</h3>
        {body ? <p className="leading-relaxed text-[#595c5e]">{body}</p> : null}
      </div>
      {imageUrl ? (
        <div className="relative h-48 overflow-hidden rounded-lg md:col-span-5">
          <Image alt={heading ?? "About"} className="object-cover" fill src={imageUrl} />
        </div>
      ) : null}
    </section>
  );
};

export const FooterSection = ({ section }: { section: StoreSection<FooterSectionProps> }) => {
  if (!section.visible) return null;
  const { links, contactEmail, contactPhone, copyrightText } = section.props;

  return (
    <footer className="border-t border-[#abadb0]/10 pt-8 text-sm text-[#595c5e]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-6">
          {links?.map((link) => (
            <a className="hover:text-[#584db2]" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
          {contactEmail ? <span>{contactEmail}</span> : null}
          {contactPhone ? <span>{contactPhone}</span> : null}
        </div>
        {copyrightText ? <p>{copyrightText}</p> : null}
      </div>
    </footer>
  );
};
