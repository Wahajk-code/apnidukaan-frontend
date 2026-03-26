import type { Role } from "@/domain/auth/guards";

export const ROLE_LABELS: Record<Role, string> = {
  guest: "Guest",
  buyer: "Buyer",
  seller: "Seller",
  admin: "Admin"
};
