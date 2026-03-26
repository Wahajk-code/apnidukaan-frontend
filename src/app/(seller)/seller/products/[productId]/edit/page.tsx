import { Card, Input, Textarea, Button } from "@/components/ui/primitives";
import type { PagePropsWithParams } from "@/types/global";

export default async function SellerEditProductPage({ params }: PagePropsWithParams<{ productId: string }>) {
  const { productId } = await params;

  return (
    <Card className="grid gap-4">
      <h1 className="editorial-title text-3xl font-semibold">Edit product {productId}</h1>
      <Input defaultValue="Updated product title" />
      <Textarea defaultValue="Refined product details and campus delivery notes." />
      <Button className="w-fit">Save changes</Button>
    </Card>
  );
}
