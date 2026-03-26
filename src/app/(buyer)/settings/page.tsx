import { Card, Input, Button, Switch } from "@/components/ui/primitives";

export default function BuyerSettingsPage() {
  return (
    <Card className="grid gap-4">
      <h1 className="editorial-title text-3xl font-semibold">Settings</h1>
      <Input defaultValue="buyer@apnidukaan.dev" />
      <div className="flex items-center justify-between rounded-2xl bg-surface-low p-4">
        <span className="text-sm">Campus promotion alerts</span>
        <Switch checked />
      </div>
      <Button className="w-fit">Save preferences</Button>
    </Card>
  );
}
