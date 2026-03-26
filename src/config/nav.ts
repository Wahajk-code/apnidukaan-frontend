import { APP_ROUTES } from "@/config/routes";

export const publicNavItems = [
  { href: APP_ROUTES.home, label: "Marketplace" },
  { href: `${APP_ROUTES.categories}/stationery`, label: "Categories" },
  { href: `${APP_ROUTES.stores}/studio-sadaf`, label: "Stores" },
  { href: APP_ROUTES.about, label: "About" },
  { href: APP_ROUTES.contact, label: "Contact" }
];

export const buyerNavItems = [
  { href: APP_ROUTES.account, label: "Overview" },
  { href: APP_ROUTES.orders, label: "Orders" },
  { href: APP_ROUTES.favorites, label: "Favorites" },
  { href: APP_ROUTES.settings, label: "Settings" }
];

export const sellerNavItems = [
  { href: APP_ROUTES.sellerDashboard, label: "Dashboard" },
  { href: APP_ROUTES.sellerProducts, label: "Products" },
  { href: APP_ROUTES.sellerOrders, label: "Orders" },
  { href: APP_ROUTES.sellerStore, label: "Store" },
  { href: APP_ROUTES.sellerAnalytics, label: "Analytics" },
  { href: APP_ROUTES.sellerSettings, label: "Settings" }
];

export const adminNavItems = [
  { href: APP_ROUTES.adminDashboard, label: "Dashboard" },
  { href: APP_ROUTES.adminSellers, label: "Sellers" },
  { href: APP_ROUTES.adminProducts, label: "Products" },
  { href: APP_ROUTES.adminOrders, label: "Orders" },
  { href: APP_ROUTES.adminReports, label: "Reports" },
  { href: APP_ROUTES.adminSettings, label: "Settings" }
];
