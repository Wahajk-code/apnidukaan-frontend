import { products } from "@/mocks/data/products";
import { withMockLatency } from "@/lib/api/mock-server";

export const productService = {
  getProductBySlug: (slug: string) =>
    withMockLatency(() => products.find((item) => item.slug === slug) ?? products[0]),
  getRelatedProducts: (category: string) =>
    withMockLatency(() => products.filter((item) => item.category === category))
};
