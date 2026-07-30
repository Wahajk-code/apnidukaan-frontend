import type { StoreLayoutConfig, StoreThemeConfig } from "@/domain/store/layout-types";

export type StoreStatus = "pending" | "active" | "paused" | "suspended";

export interface Store {
  id: string;
  ownerUserId: string;
  handle: string;
  name: string;
  description: string | null;
  status: StoreStatus;
  shippingFee: number;
  publishedAt: string | null;
  layoutConfig: StoreLayoutConfig;
  themeConfig: StoreThemeConfig;
}

export type { StoreLayoutConfig, StoreThemeConfig } from "@/domain/store/layout-types";
