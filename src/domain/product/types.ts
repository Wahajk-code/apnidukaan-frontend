export interface Product {
  id: string;
  slug: string;
  storeId: string;
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  gallery: string[];
  badge?: string;
  stock: number;
  rating: number;
  soldCount: number;
  campusDelivery: boolean;
}
