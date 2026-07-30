// Mirrors apnidukaan-backend/src/stores/store-layout.types.ts field-for-field.
export type SectionType = "hero" | "productGrid" | "about" | "footer";

export interface HeroSectionProps {
  imageUrl?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ProductGridSectionProps {
  heading?: string;
}

export interface AboutSectionProps {
  heading?: string;
  body?: string;
  imageUrl?: string;
}

export interface FooterSectionProps {
  links?: { label: string; href: string }[];
  contactEmail?: string;
  contactPhone?: string;
  copyrightText?: string;
}

export interface StoreSection<TProps = Record<string, unknown>> {
  type: SectionType;
  visible: boolean;
  props: TProps;
}

export interface StoreLayoutConfig {
  sections: [
    StoreSection<HeroSectionProps>,
    StoreSection<ProductGridSectionProps>,
    StoreSection<AboutSectionProps>,
    StoreSection<FooterSectionProps>
  ];
}

export interface StoreThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  fontPairingId: string;
  logoUrl?: string;
}
