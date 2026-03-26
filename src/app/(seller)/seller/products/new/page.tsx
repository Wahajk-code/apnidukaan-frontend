import { Card, Input, Textarea, Button } from "@/components/ui/primitives";

export default function SellerNewProductPage() {
  return (
    <Card className="grid gap-4">
      <h1 className="editorial-title text-3xl font-semibold">Add product</h1>
      <Input defaultValue="New product title" />
      <Input defaultValue="1499" />
      <Textarea defaultValue="Product description..." />
      <Button className="w-fit">Create listing</Button>
    </Card>
  );
}
