export interface ProductImage {
  id: string;
  url: string;
  order: number;
  isPrimary: boolean;
}

export type ProductStatus = "draft" | "published";

export interface Product {
  id: string;
  storeId: string;
  categoryId: string | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compareAtPrice: number | null;
  sku: string | null;
  stock: number;
  status: ProductStatus;
  images: ProductImage[];
}

export const primaryImageUrl = (product: Pick<Product, "images">): string | undefined =>
  product.images.find((image) => image.isPrimary)?.url ?? product.images[0]?.url;
