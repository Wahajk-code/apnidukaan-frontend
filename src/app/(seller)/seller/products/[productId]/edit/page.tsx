"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Button, Card, Input, Select, Spinner, Textarea } from "@/components/ui/primitives";
import { APP_ROUTES } from "@/config/routes";
import type { Product } from "@/domain/product/types";
import type { PagePropsWithParams } from "@/types/global";
import { sellerProductService } from "@/services/product.service";
import { useToast } from "@/hooks/use-toast";
import { ApiClientError } from "@/lib/api/http-error";

export default function SellerEditProductPage({ params }: PagePropsWithParams<{ productId: string }>) {
  const { productId } = use(params);
  const router = useRouter();
  const { pushToast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    void sellerProductService.getOneMine(productId).then((item) => {
      setProduct(item);
      setName(item.name);
      setDescription(item.description ?? "");
      setPrice(String(item.price));
      setStock(String(item.stock));
      setStatus(item.status);
    });
  }, [productId]);

  if (!product) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  const handleSave = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      await sellerProductService.update(productId, {
        name,
        description: description || undefined,
        price: Number(price),
        stock: Number(stock),
        status
      });
      pushToast({ title: "Product updated", description: name, tone: "success" });
      router.push(APP_ROUTES.sellerProducts);
      router.refresh();
    } catch (err) {
      const message = err instanceof ApiClientError ? err.message : "Something went wrong.";
      setError(message);
      pushToast({ title: "Couldn't save product", description: message, tone: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setIsSubmitting(true);
    try {
      await sellerProductService.softDelete(productId);
      pushToast({ title: "Product deleted", description: name, tone: "default" });
      router.push(APP_ROUTES.sellerProducts);
      router.refresh();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="grid max-w-xl gap-4">
      <h1 className="editorial-title text-3xl font-semibold">Edit product</h1>
      <Input onChange={(event) => setName(event.target.value)} placeholder="Product name" value={name} />
      <Input onChange={(event) => setPrice(event.target.value)} placeholder="Price (PKR)" type="number" value={price} />
      <Input onChange={(event) => setStock(event.target.value)} placeholder="Stock" type="number" value={stock} />
      <Textarea onChange={(event) => setDescription(event.target.value)} placeholder="Description" value={description} />
      <Select onChange={(event) => setStatus(event.target.value as "draft" | "published")} value={status}>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </Select>
      {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}
      <div className="flex gap-3">
        <Button disabled={isSubmitting} onClick={() => void handleSave()}>
          {isSubmitting ? "Saving…" : "Save changes"}
        </Button>
        <Button disabled={isSubmitting} onClick={() => void handleDelete()} variant="destructive">
          Delete
        </Button>
      </div>
    </Card>
  );
}
