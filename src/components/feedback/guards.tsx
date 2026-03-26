"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import type { Role } from "@/domain/auth/guards";
import { APP_ROUTES } from "@/config/routes";
import { useAuth } from "@/hooks/use-auth";

export const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { session } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!session.isAuthenticated) {
      router.replace(`${APP_ROUTES.login}?next=${pathname}`);
    }
  }, [pathname, router, session.isAuthenticated]);

  return <>{children}</>;
};

export const GuestOnlyGuard = ({ children }: { children: React.ReactNode }) => {
  const { session } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (session.isAuthenticated) {
      router.replace(APP_ROUTES.postAuthHomeByRole[session.role]);
    }
  }, [router, session.isAuthenticated, session.role]);

  return <>{children}</>;
};

export const RoleGuard = ({
  roles,
  children
}: {
  roles: Role[];
  children: React.ReactNode;
}) => {
  const { session } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!roles.includes(session.role)) {
      router.replace(APP_ROUTES.unauthorized);
    }
  }, [roles, router, session.role]);

  return <>{children}</>;
};
