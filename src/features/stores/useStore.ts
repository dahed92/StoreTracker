import { useCallback, useEffect, useState } from "react";
import { fetchStore } from "./api";
import type { Store } from "./types";

export type StoreStatus = "loading" | "ready" | "error";

export interface StoreResult {
  store: Store | null;
  status: StoreStatus;
  error: string | null;
  reload: () => Promise<void>;
}

export function useStore(id: string | undefined): StoreResult {
  const [store, setStore] = useState<Store | null>(null);
  const [status, setStatus] = useState<StoreStatus>("loading");
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!id) {
      setStore(null);
      setStatus("error");
      setError("Ce magasin est introuvable.");
      return;
    }

    setStatus("loading");
    setError(null);
    try {
      setStore(await fetchStore(id));
      setStatus("ready");
    } catch (cause) {
      setStore(null);
      setStatus("error");
      setError(cause instanceof Error ? cause.message : "Impossible de charger le magasin.");
    }
  }, [id]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { store, status, error, reload };
}
