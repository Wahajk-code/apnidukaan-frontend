import { Card, Input, Button } from "@/components/ui/primitives";

export default function OtpPage() {
  return (
    <Card className="max-w-md">
      <h1 className="editorial-title text-3xl font-semibold">OTP verification</h1>
      <Input className="mt-6" defaultValue="123456" />
      <Button className="mt-4">Verify</Button>
    </Card>
  );
}
