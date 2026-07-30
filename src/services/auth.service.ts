import type { LoginPayload, RegisterPayload, Session } from "@/domain/auth/types";
import type { Role } from "@/domain/common/types";
import { apiFetch } from "@/lib/api/http";
import { guestSession } from "@/lib/auth/session";
import { tokenStore } from "@/lib/api/token-store";

interface MeResponse {
  id: string;
  email: string;
  name: string;
  roles: Exclude<Role, "guest">[];
}

interface AccessTokenResponse {
  accessToken: string;
}

const pickPrimaryRole = (roles: Exclude<Role, "guest">[]): Role => {
  if (roles.includes("admin")) return "admin";
  if (roles.includes("seller")) return "seller";
  if (roles.includes("buyer")) return "buyer";
  return "guest";
};

const toSession = (me: MeResponse): Session => {
  const role = pickPrimaryRole(me.roles);
  return {
    user: { id: me.id, name: me.name, email: me.email, role },
    role,
    isAuthenticated: true
  };
};

// `apiFetch` transparently retries a 401 through /auth/refresh (the httpOnly
// cookie), so this doubles as both "who am I" and "silently restore session".
const fetchSession = async (): Promise<Session> => {
  const me = await apiFetch<MeResponse>("/auth/me");
  return toSession(me);
};

export const authService = {
  login: async (payload: LoginPayload) => {
    const { accessToken } = await apiFetch<AccessTokenResponse>("/auth/login", {
      method: "POST",
      body: { email: payload.email, password: payload.password }
    });
    tokenStore.set(accessToken);
    return fetchSession();
  },
  register: async (payload: RegisterPayload) => {
    const { accessToken } = await apiFetch<AccessTokenResponse>("/auth/register", {
      method: "POST",
      body: {
        name: payload.name,
        email: payload.email,
        password: payload.password,
        role: payload.role
      }
    });
    tokenStore.set(accessToken);
    return fetchSession();
  },
  logout: async () => {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } finally {
      tokenStore.set(null);
    }
  },
  /** Called once on app boot to redeem the httpOnly refresh cookie, if any. */
  restoreSession: async (): Promise<Session> => {
    try {
      return await fetchSession();
    } catch {
      tokenStore.set(null);
      return guestSession;
    }
  }
};
