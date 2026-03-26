import { Card, Input, Select, Button } from "@/components/ui/primitives";

export default function SellerCustomizePage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
      <Card className="grid gap-4">
        <h1 className="editorial-title text-3xl font-semibold">Store customization</h1>
        <Select defaultValue="editorial">
          <option value="gallery">Gallery</option>
          <option value="catalog">Catalog</option>
          <option value="minimal">Minimal</option>
          <option value="editorial">Editorial</option>
          <option value="spotlight">Spotlight</option>
        </Select>
        <Input defaultValue="#4546d7" />
        <Input defaultValue="Curated study essentials" />
        <Button className="w-fit">Save preview</Button>
      </Card>
      <Card className="bg-gradient-to-br from-primary to-primary-soft text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-[rgba(255,255,255,0.7)]">Live preview</p>
        <h2 className="editorial-title mt-4 text-4xl font-semibold">Studio Sadaf</h2>
        <p className="mt-3 max-w-lg text-sm text-[rgba(255,255,255,0.8)]">Soft minimalism meets productive chaos.</p>
      </Card>
    </div>
  );
}
