"use client";

import { useEffect, useState } from "react";

import type { Store } from "@/domain/store/types";
import { myStoreService } from "@/services/storefront.service";
import { ApiClientError } from "@/lib/api/http-error";

interface UseMyStoreResult {
  store: Store | null;
  isLoading: boolean;
  hasStore: boolean;
  reload: () => Promise<void>;
}

/** Fetches the current seller's own store, if any. Used by client-rendered seller pages. */
export const useMyStore = (): UseMyStoreResult => {
  const [store, setStore] = useState<Store | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const load = async () => {
    setIsLoading(true);
    try {
      setStore(await myStoreService.getMine());
    } catch (err) {
      if (err instanceof ApiClientError && err.statusCode === 404) {
        setStore(null);
      } else {
        throw err;
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { store, isLoading, hasStore: store !== null, reload: load };
};
