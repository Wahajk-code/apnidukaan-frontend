import { Card, Switch, Button } from "@/components/ui/primitives";

export default function AdminSettingsPage() {
  return (
    <Card className="grid gap-4">
      <h1 className="editorial-title text-3xl font-semibold">Admin settings</h1>
      <div className="flex items-center justify-between rounded-2xl bg-surface-low p-4">
        <span className="text-sm">Enable stricter moderation mode</span>
        <Switch checked />
      </div>
      <Button className="w-fit">Save policies</Button>
    </Card>
  );
}
