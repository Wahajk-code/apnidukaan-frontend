import type { LoginPayload, RegisterPayload, Session } from "@/domain/auth/types";
import { users } from "@/mocks/data/users";
import { withMockLatency } from "@/lib/api/mock-server";

const toSession = (userId: string): Session => {
  const user = users.find((item) => item.id === userId) ?? users[0];
  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    },
    role: user.role,
    isAuthenticated: true
  };
};

export const authService = {
  login: (payload: LoginPayload) =>
    withMockLatency(() => {
      const matchedUser =
        payload.role
          ? users.find((item) => item.role === payload.role)
          : users.find((item) => item.email === payload.email);

      return toSession(matchedUser?.id ?? users[0].id);
    }),
  register: (payload: RegisterPayload) =>
    withMockLatency(() => ({
      user: {
        id: `user-${Date.now()}`,
        email: payload.email,
        name: payload.name,
        role: payload.role
      },
      role: payload.role,
      isAuthenticated: true
    }) satisfies Session),
  logout: () => withMockLatency(() => true),
  getRoleSwitcherOptions: () =>
    withMockLatency(() =>
      users.map((user) => ({
        label: `${user.role} demo`,
        value: user.role
      }))
    )
};
