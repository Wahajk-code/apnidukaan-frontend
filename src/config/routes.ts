import type { Role } from "@/domain/auth/guards";

export const APP_ROUTES = {
  home: "/",
  categories: "/categories",
  stores: "/stores",
  products: "/products",
  cart: "/cart",
  checkout: "/checkout",
  about: "/about",
  contact: "/contact",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  otp: "/otp",
  account: "/account",
  favorites: "/favorites",
  orders: "/orders",
  settings: "/settings",
  sellerDashboard: "/seller/dashboard",
  sellerOnboarding: "/seller/onboarding",
  sellerProducts: "/seller/products",
  sellerOrders: "/seller/orders",
  sellerStore: "/seller/store",
  sellerStoreCustomize: "/seller/store/customize",
  sellerAnalytics: "/seller/analytics",
  sellerSettings: "/seller/settings",
  adminDashboard: "/admin/dashboard",
  adminSellers: "/admin/sellers",
  adminProducts: "/admin/products",
  adminOrders: "/admin/orders",
  adminReports: "/admin/reports",
  adminSettings: "/admin/settings",
  unauthorized: "/unauthorized",
  postAuthHomeByRole: {
    guest: "/",
    buyer: "/account",
    seller: "/seller/dashboard",
    admin: "/admin/dashboard"
  } satisfies Record<Role, string>
} as const;

export const AUTH_ROUTES = [
  APP_ROUTES.login,
  APP_ROUTES.register,
  APP_ROUTES.forgotPassword,
  APP_ROUTES.otp
];

export const PROTECTED_ROUTE_GROUPS = {
  "/account": ["buyer", "seller", "admin"],
  "/orders": ["buyer", "seller", "admin"],
  "/favorites": ["buyer"],
  "/settings": ["buyer", "seller", "admin"],
  "/seller": ["seller", "admin"],
  "/admin": ["admin"]
} as const;
