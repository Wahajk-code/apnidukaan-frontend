"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import type { Role } from "@/domain/auth/guards";
import { APP_ROUTES } from "@/config/routes";
import { useAuth } from "@/hooks/use-auth";

export const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { session, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !session.isAuthenticated) {
      router.replace(`${APP_ROUTES.login}?next=${pathname}`);
    }
  }, [isLoading, pathname, router, session.isAuthenticated]);

  return <>{children}</>;
};

export const GuestOnlyGuard = ({ children }: { children: React.ReactNode }) => {
  const { session, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && session.isAuthenticated) {
      router.replace(APP_ROUTES.postAuthHomeByRole[session.role]);
    }
  }, [isLoading, router, session.isAuthenticated, session.role]);

  return <>{children}</>;
};

export const RoleGuard = ({
  roles,
  children
}: {
  roles: Role[];
  children: React.ReactNode;
}) => {
  const { session, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !roles.includes(session.role)) {
      router.replace(APP_ROUTES.unauthorized);
    }
  }, [isLoading, roles, router, session.role]);

  return <>{children}</>;
};
