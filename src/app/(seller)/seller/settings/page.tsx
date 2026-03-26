import { Card, Input, Switch, Button } from "@/components/ui/primitives";

export default function SellerSettingsPage() {
  return (
    <Card className="grid gap-4">
      <h1 className="editorial-title text-3xl font-semibold">Seller settings</h1>
      <Input defaultValue="support@studiosadaf.dev" />
      <div className="flex items-center justify-between rounded-2xl bg-surface-low p-4">
        <span className="text-sm">Vacation mode</span>
        <Switch checked={false} />
      </div>
      <Button className="w-fit">Save settings</Button>
    </Card>
  );
}
