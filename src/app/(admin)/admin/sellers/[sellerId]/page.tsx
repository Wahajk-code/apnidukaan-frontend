import { Card } from "@/components/ui/primitives";
import type { PagePropsWithParams } from "@/types/global";

export default async function AdminSellerDetailPage({ params }: PagePropsWithParams<{ sellerId: string }>) {
  const { sellerId } = await params;

  return (
    <Card>
      <h1 className="editorial-title text-3xl font-semibold">Seller moderation</h1>
      <p className="mt-3 text-sm text-ink-soft">Admin moderation detail for seller {sellerId}.</p>
    </Card>
  );
}
