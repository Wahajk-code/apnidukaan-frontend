import { Card } from "@/components/ui/primitives";
import type { PagePropsWithParams } from "@/types/global";

export default async function SellerOrderDetailPage({ params }: PagePropsWithParams<{ orderId: string }>) {
  const { orderId } = await params;

  return (
    <Card>
      <h1 className="editorial-title text-3xl font-semibold">Seller order view</h1>
      <p className="mt-3 text-sm text-ink-soft">Detailed packing, delivery, and buyer messaging tools will connect here for order {orderId}.</p>
    </Card>
  );
}
