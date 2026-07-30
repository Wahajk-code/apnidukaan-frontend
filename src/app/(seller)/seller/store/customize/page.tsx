"use client";

import { useEffect, useState } from "react";

import { Button, Card, Input, Select, Spinner, Switch, Textarea } from "@/components/ui/primitives";
import { FONT_PAIRINGS } from "@/domain/store/font-pairings";
import type { StoreLayoutConfig, StoreThemeConfig } from "@/domain/store/types";
import { useMyStore } from "@/hooks/use-my-store";
import { useToast } from "@/hooks/use-toast";
import { myStoreService } from "@/services/storefront.service";
import { ApiClientError } from "@/lib/api/http-error";

export default function SellerCustomizePage() {
  const { store, isLoading, hasStore } = useMyStore();
  const { pushToast } = useToast();
  const [layout, setLayout] = useState<StoreLayoutConfig | null>(null);
  const [theme, setTheme] = useState<StoreThemeConfig | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  useEffect(() => {
    if (store) {
      setLayout(store.layoutConfig);
      setTheme(store.themeConfig);
    }
  }, [store]);

  if (isLoading || !layout || !theme) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!hasStore || !store) {
    return <p className="text-sm text-ink-soft">Create a store first.</p>;
  }

  const [hero, productGrid, about, footer] = layout.sections;

  const updateSection = <T extends Record<string, unknown>>(
    index: number,
    patch: Partial<T> | { visible: boolean }
  ) => {
    setLayout((current) => {
      if (!current) return current;
      const sections = [...current.sections] as StoreLayoutConfig["sections"];
      const target = sections[index];
      sections[index] = {
        ...target,
        ...("visible" in patch ? { visible: patch.visible as boolean } : {}),
        props: "visible" in patch ? target.props : { ...target.props, ...patch }
      } as (typeof sections)[number];
      return { sections };
    });
  };

  const handleSave = async () => {
    setError(null);
    setIsSaving(true);
    try {
      const updatedStore = await myStoreService.updateLayout(store.id, layout);
      await myStoreService.updateTheme(store.id, theme);
      setLayout(updatedStore.layoutConfig);
      setSavedAt(Date.now());
      pushToast({ title: "Store updated", tone: "success" });
    } catch (err) {
      const message = err instanceof ApiClientError ? err.message : "Something went wrong.";
      setError(message);
      pushToast({ title: "Couldn't save changes", description: message, tone: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card className="grid gap-6">
        <h1 className="editorial-title text-3xl font-semibold">Store customization</h1>

        <section className="grid gap-3 rounded-2xl bg-surface-low p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Hero</h2>
            <Switch checked={hero.visible} onClick={() => updateSection(0, { visible: !hero.visible })} />
          </div>
          <Input
            onChange={(event) => updateSection(0, { heading: event.target.value })}
            placeholder="Heading"
            value={hero.props.heading ?? ""}
          />
          <Input
            onChange={(event) => updateSection(0, { subheading: event.target.value })}
            placeholder="Subheading"
            value={hero.props.subheading ?? ""}
          />
        </section>

        <section className="grid gap-3 rounded-2xl bg-surface-low p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Product grid</h2>
            <Switch checked={productGrid.visible} onClick={() => updateSection(1, { visible: !productGrid.visible })} />
          </div>
          <Input
            onChange={(event) => updateSection(1, { heading: event.target.value })}
            placeholder="Heading"
            value={productGrid.props.heading ?? ""}
          />
        </section>

        <section className="grid gap-3 rounded-2xl bg-surface-low p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">About</h2>
            <Switch checked={about.visible} onClick={() => updateSection(2, { visible: !about.visible })} />
          </div>
          <Input
            onChange={(event) => updateSection(2, { heading: event.target.value })}
            placeholder="Heading"
            value={about.props.heading ?? ""}
          />
          <Textarea
            onChange={(event) => updateSection(2, { body: event.target.value })}
            placeholder="Tell buyers about your store"
            value={about.props.body ?? ""}
          />
        </section>

        <section className="grid gap-3 rounded-2xl bg-surface-low p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Footer</h2>
            <Switch checked={footer.visible} onClick={() => updateSection(3, { visible: !footer.visible })} />
          </div>
          <Input
            onChange={(event) => updateSection(3, { contactEmail: event.target.value })}
            placeholder="Contact email"
            value={footer.props.contactEmail ?? ""}
          />
          <Input
            onChange={(event) => updateSection(3, { contactPhone: event.target.value })}
            placeholder="Contact phone"
            value={footer.props.contactPhone ?? ""}
          />
        </section>

        <section className="grid gap-3 rounded-2xl bg-surface-low p-4">
          <h2 className="font-semibold">Theme</h2>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-1 text-xs text-ink-soft">
              Primary color
              <Input
                onChange={(event) => setTheme({ ...theme, primaryColor: event.target.value })}
                type="color"
                value={theme.primaryColor}
              />
            </label>
            <label className="grid gap-1 text-xs text-ink-soft">
              Secondary color
              <Input
                onChange={(event) => setTheme({ ...theme, secondaryColor: event.target.value })}
                type="color"
                value={theme.secondaryColor}
              />
            </label>
          </div>
          <Select
            onChange={(event) => setTheme({ ...theme, fontPairingId: event.target.value })}
            value={theme.fontPairingId}
          >
            {FONT_PAIRINGS.map((pairing) => (
              <option key={pairing.id} value={pairing.id}>
                {pairing.headingFont} / {pairing.bodyFont}
              </option>
            ))}
          </Select>
        </section>

        {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}
        {savedAt ? <p className="text-sm font-medium text-success">Saved.</p> : null}
        <Button className="w-fit" disabled={isSaving} onClick={() => void handleSave()}>
          {isSaving ? "Saving…" : "Save changes"}
        </Button>
      </Card>

      <Card className="bg-gradient-to-br from-primary to-primary-soft text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-[rgba(255,255,255,0.7)]">Live preview</p>
        <h2 className="editorial-title mt-4 text-4xl font-semibold">{hero.props.heading || store.name}</h2>
        <p className="mt-3 max-w-lg text-sm text-[rgba(255,255,255,0.8)]">{hero.props.subheading}</p>
      </Card>
    </div>
  );
}
