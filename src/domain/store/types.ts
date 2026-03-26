export interface StoreTheme {
  template: "gallery" | "catalog" | "minimal" | "editorial" | "spotlight";
  primaryColor: string;
  header: string;
  tagline: string;
}

export interface Store {
  id: string;
  slug: string;
  name: string;
  ownerName: string;
  category: string;
  description: string;
  rating: number;
  reviewCount: number;
  coverImage: string;
  avatar: string;
  followers: number;
  isProfessional: boolean;
  status: "open" | "busy" | "closed";
  theme: StoreTheme;
}
