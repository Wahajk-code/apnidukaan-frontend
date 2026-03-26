import { Card, Input, Button } from "@/components/ui/primitives";

export default function ForgotPasswordPage() {
  return (
    <Card className="max-w-md">
      <h1 className="editorial-title text-3xl font-semibold">Forgot password</h1>
      <p className="mt-3 text-sm text-ink-soft">This is a UI-only flow for now.</p>
      <Input className="mt-6" defaultValue="buyer@apnidukaan.dev" />
      <Button className="mt-4">Send OTP</Button>
    </Card>
  );
}
