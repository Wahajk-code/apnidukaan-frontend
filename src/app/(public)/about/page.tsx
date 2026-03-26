import { Card } from "@/components/ui/primitives";

export default function AboutPage() {
  return (
    <div className="container-shell py-8">
      <Card>
        <h1 className="editorial-title text-4xl font-semibold">About ApniDukaan</h1>
        <p className="mt-4 max-w-3xl text-sm text-ink-soft">
          ApniDukaan is a university-first storefront platform where student sellers can present their products with more intention than a generic classifieds feed.
        </p>
      </Card>
    </div>
  );
}
