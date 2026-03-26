import type { Role } from "@/domain/common/types";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  campus: string;
}
