import type { Session } from "@/domain/auth/types";

export const SESSION_KEY = "apni_session";

export const guestSession: Session = {
  user: null,
  role: "guest",
  isAuthenticated: false
};

export const serializeSession = (session: Session) => JSON.stringify(session);

export const deserializeSession = (value: string | null) => {
  if (!value) {
    return guestSession;
  }

  try {
    return JSON.parse(value) as Session;
  } catch {
    return guestSession;
  }
};
