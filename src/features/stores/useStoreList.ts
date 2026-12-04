import { useCallback, useEffect, useRef, useState } from "react";
import { fetchStores } from "./api";
import { readPositiveInt } from "./env";
import type { Store } from "./types";

export type StoreListStatus = "loading" | "refreshing" | "loadingMore" | "ready" | "error";

export interface StoreListResult {
  stores: Store[];
  total: number;
  status: StoreListStatus;
  error: string | null;
  hasMore: boolean;
  refresh: () => Promise<void>;
  loadMore: () => void;
}

export function useStoreList(query: string): StoreListResult {
  const pageSize = readPositiveInt("EXPO_PUBLIC_STORES_PAGE_SIZE", 12);
  const [stores, setStores] = useState<Store[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [status, setStatus] = useState<StoreListStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);
  const pageRef = useRef(0);
  const hasMoreRef = useRef(false);
  const statusRef = useRef<StoreListStatus>("loading");

  const run = useCallback(
    async (nextPage: number, presentation: "loading" | "refreshing" | "loadingMore") => {
      const id = ++requestId.current;
      statusRef.current = presentation;
      setStatus(presentation);
      setError(null);
      if (presentation === "loading") setStores([]);

      try {
        const result = await fetchStores({ query, page: nextPage, pageSize });
        if (id !== requestId.current) return;
        setStores((current) =>
          presentation === "loadingMore" ? [...current, ...result.items] : result.items,
        );
        pageRef.current = result.page;
        hasMoreRef.current = result.hasMore;
        setTotal(result.total);
        setHasMore(result.hasMore);
        statusRef.current = "ready";
        setStatus("ready");
      } catch (cause) {
        if (id !== requestId.current) return;
        setError(cause instanceof Error ? cause.message : "Impossible de charger les magasins.");
        statusRef.current = "error";
        setStatus("error");
      }
    },
    [pageSize, query],
  );

  useEffect(() => {
    void run(1, "loading");
  }, [run]);

  const refresh = useCallback(() => run(1, "refreshing"), [run]);

  const loadMore = useCallback(() => {
    if (!hasMoreRef.current) return;
    const current = statusRef.current;
    if (current === "loading" || current === "loadingMore" || current === "refreshing") return;
    void run(pageRef.current + 1, "loadingMore");
  }, [run]);

  return { stores, total, status, error, hasMore, refresh, loadMore };
}
