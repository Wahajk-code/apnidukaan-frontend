import Link from "next/link";

import { Card } from "@/components/ui/primitives";
import { APP_ROUTES } from "@/config/routes";

export default function UnauthorizedPage() {
  return (
    <div className="container-shell py-8">
      <Card className="max-w-xl">
        <h1 className="editorial-title text-4xl font-semibold">Unauthorized</h1>
        <p className="mt-3 text-sm text-ink-soft">Your current demo role does not have access to that area.</p>
        <Link className="mt-6 inline-flex rounded-pill bg-primary px-4 py-2.5 text-sm font-semibold text-white" href={APP_ROUTES.login}>
          Switch account
        </Link>
      </Card>
    </div>
  );
}
