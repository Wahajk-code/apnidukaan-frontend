import type { Session } from "@/domain/auth/types";

export const guestSession: Session = {
  user: null,
  role: "guest",
  isAuthenticated: false
};
