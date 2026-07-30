"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button, Card, Input, Select, Spinner, Textarea } from "@/components/ui/primitives";
import { APP_ROUTES } from "@/config/routes";
import { useMyStore } from "@/hooks/use-my-store";
import { useToast } from "@/hooks/use-toast";
import { sellerProductService } from "@/services/product.service";
import { ApiClientError } from "@/lib/api/http-error";

export default function SellerNewProductPage() {
  const router = useRouter();
  const { store, isLoading } = useMyStore();
  const { pushToast } = useToast();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!store) {
    return <p className="text-sm text-ink-soft">Create your store first.</p>;
  }

  const handleSubmit = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      await sellerProductService.create(store.id, {
        name,
        description: description || undefined,
        price: Number(price),
        stock: Number(stock),
        status
      });
      pushToast({ title: "Product created", description: name, tone: "success" });
      router.push(APP_ROUTES.sellerProducts);
      router.refresh();
    } catch (err) {
      const message = err instanceof ApiClientError ? err.message : "Something went wrong.";
      setError(message);
      pushToast({ title: "Couldn't create product", description: message, tone: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit = name.trim().length > 0 && Number(price) >= 0 && Number(stock) >= 0 && !isSubmitting;

  return (
    <Card className="grid max-w-xl gap-4">
      <h1 className="editorial-title text-3xl font-semibold">Add product</h1>
      <Input onChange={(event) => setName(event.target.value)} placeholder="Product name" value={name} />
      <Input onChange={(event) => setPrice(event.target.value)} placeholder="Price (PKR)" type="number" value={price} />
      <Input onChange={(event) => setStock(event.target.value)} placeholder="Stock" type="number" value={stock} />
      <Textarea onChange={(event) => setDescription(event.target.value)} placeholder="Description" value={description} />
      <Select onChange={(event) => setStatus(event.target.value as "draft" | "published")} value={status}>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </Select>
      {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}
      <Button className="w-fit" disabled={!canSubmit} onClick={() => void handleSubmit()}>
        {isSubmitting ? "Creating…" : "Create listing"}
      </Button>
    </Card>
  );
}
