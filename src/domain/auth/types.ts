import type { Role } from "@/domain/common/types";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  storeId?: string;
}

export interface Session {
  user: SessionUser | null;
  role: Role;
  isAuthenticated: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
  role?: Exclude<Role, "guest">;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: "buyer" | "seller";
}
