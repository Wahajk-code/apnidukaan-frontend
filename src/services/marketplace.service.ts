import { categories } from "@/mocks/data/categories";
import { products } from "@/mocks/data/products";
import { stores } from "@/mocks/data/stores";
import { withMockLatency } from "@/lib/api/mock-server";

export const marketplaceService = {
  getHome: () =>
    withMockLatency(() => ({
      heroStore: stores[0],
      categories,
      featuredStores: stores,
      trendingProducts: products,
      promo: {
        title: "Build a storefront that feels premium from day one",
        description: "From notebooks to food drops, every seller gets a crafted visual identity."
      }
    })),
  getCategoryBySlug: (slug: string) =>
    withMockLatency(() => ({
      category: categories.find((item) => item.slug === slug) ?? categories[0],
      products: products.filter((item) => item.category === slug)
    }))
};
