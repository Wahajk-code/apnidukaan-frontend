"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Button, Card, Input, Textarea } from "@/components/ui/primitives";
import { APP_ROUTES } from "@/config/routes";
import { storeService } from "@/services/store.service";
import { myStoreService } from "@/services/storefront.service";
import { useToast } from "@/hooks/use-toast";
import { ApiClientError } from "@/lib/api/http-error";

type HandleStatus = "idle" | "checking" | "available" | "unavailable";

export default function SellerOnboardingPage() {
  const router = useRouter();
  const { pushToast } = useToast();
  const [handle, setHandle] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [handleStatus, setHandleStatus] = useState<HandleStatus>("idle");
  const [handleReason, setHandleReason] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!handle) {
      setHandleStatus("idle");
      return;
    }
    setHandleStatus("checking");
    const timeout = setTimeout(() => {
      void storeService.checkHandleAvailability(handle).then((result) => {
        setHandleStatus(result.available ? "available" : "unavailable");
        setHandleReason(result.available ? null : (result.reason ?? null));
      });
    }, 400);
    return () => clearTimeout(timeout);
  }, [handle]);

  const handleSubmit = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      await myStoreService.create({ handle, name, description: description || undefined });
      pushToast({ title: "Store created", description: name, tone: "success" });
      router.push(APP_ROUTES.sellerStore);
      router.refresh();
    } catch (err) {
      const message = err instanceof ApiClientError ? err.message : "Something went wrong. Please try again.";
      setError(message);
      pushToast({ title: "Couldn't create store", description: message, tone: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit = name.trim().length >= 2 && handleStatus === "available" && !isSubmitting;

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16">
      <Card className="grid gap-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#584db2]">Set up your store</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Create your storefront</h1>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-ink-soft" htmlFor="store-name">
            Store name
          </label>
          <Input id="store-name" onChange={(event) => setName(event.target.value)} placeholder="Hostel Treats" value={name} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-ink-soft" htmlFor="store-handle">
            Store handle
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm text-ink-soft">apnidukaan.com/stores/</span>
            <Input
              id="store-handle"
              onChange={(event) => setHandle(event.target.value.toLowerCase().trim())}
              placeholder="hostel-treats"
              value={handle}
            />
          </div>
          {handleStatus === "checking" ? <p className="text-xs text-ink-soft">Checking availability…</p> : null}
          {handleStatus === "available" ? <p className="text-xs font-semibold text-success">Available</p> : null}
          {handleStatus === "unavailable" ? (
            <p className="text-xs font-semibold text-destructive">
              {handleReason === "taken" ? "Already taken" : handleReason === "reserved" ? "Reserved word" : "Invalid handle"}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-ink-soft" htmlFor="store-description">
            Description (optional)
          </label>
          <Textarea
            id="store-description"
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What are you selling?"
            value={description}
          />
        </div>

        {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}

        <Button className="w-fit" disabled={!canSubmit} onClick={() => void handleSubmit()}>
          {isSubmitting ? "Creating…" : "Create store"}
        </Button>
      </Card>
    </div>
  );
}
