import type { Role } from "@/domain/common/types";

export type { Role };

export const hasRequiredRole = (role: Role, allowedRoles: readonly Role[]) =>
  allowedRoles.includes(role);
