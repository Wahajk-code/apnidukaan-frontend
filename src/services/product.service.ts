import type { Product, ProductImage } from "@/domain/product/types";
import { apiFetch } from "@/lib/api/http";
import { toNumber, toNumberOrNull } from "@/lib/api/decimal";

export interface RawProduct {
  id: string;
  storeId: string;
  categoryId: string | null;
  name: string;
  slug: string;
  description: string | null;
  price: string | number;
  compareAtPrice: string | number | null;
  sku: string | null;
  stock: number;
  status: "draft" | "published";
  images: ProductImage[];
}

export const mapProduct = (raw: RawProduct): Product => ({
  ...raw,
  price: toNumber(raw.price),
  compareAtPrice: toNumberOrNull(raw.compareAtPrice)
});

export interface ProductInput {
  name: string;
  description?: string;
  price: number;
  compareAtPrice?: number;
  sku?: string;
  categoryId?: string;
  stock: number;
  status?: "draft" | "published";
}

/** Public, buyer-facing product lookups — no auth required. */
export const productService = {
  getPublicProducts: async (storeId: string) => {
    const raw = await apiFetch<RawProduct[]>(`/stores/${storeId}/products`);
    return raw.map(mapProduct);
  },
  getProductBySlug: async (storeId: string, slug: string) => {
    const raw = await apiFetch<RawProduct>(`/stores/${storeId}/products/${slug}/by-slug`);
    return mapProduct(raw);
  }
};

/** Seller-facing CRUD over the seller's own products. */
export const sellerProductService = {
  getMine: async (storeId: string) => {
    const raw = await apiFetch<RawProduct[]>(`/stores/${storeId}/products/mine`);
    return raw.map(mapProduct);
  },
  getOneMine: async (productId: string) => mapProduct(await apiFetch<RawProduct>(`/products/${productId}/mine`)),
  create: async (storeId: string, payload: ProductInput) =>
    mapProduct(await apiFetch<RawProduct>(`/stores/${storeId}/products`, { method: "POST", body: payload })),
  update: async (productId: string, payload: Partial<ProductInput>) =>
    mapProduct(await apiFetch<RawProduct>(`/products/${productId}`, { method: "PATCH", body: payload })),
  softDelete: (productId: string) => apiFetch(`/products/${productId}`, { method: "DELETE" }),
  restore: (productId: string) => apiFetch(`/products/${productId}/restore`, { method: "POST" }),
  addImage: (productId: string, url: string, isPrimary?: boolean) =>
    apiFetch(`/products/${productId}/images`, { method: "POST", body: { url, isPrimary } })
};
