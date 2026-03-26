import type { Role } from "@/domain/auth/guards";

export const roleCanManageStore = (role: Role) => role === "seller" || role === "admin";
export const roleCanAccessAdmin = (role: Role) => role === "admin";
