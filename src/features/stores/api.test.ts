/// <reference types="jest" />

import { fetchStore, fetchStores, StoreNotFoundError } from "./api";
import { STORE_CATALOG } from "./catalog";

beforeEach(() => {
  process.env.EXPO_PUBLIC_STORES_PAGE_SIZE = "10";
  process.env.EXPO_PUBLIC_STORES_API_DELAY_MS = "0";
  delete process.env.EXPO_PUBLIC_STORES_API_URL;
});

describe("catalogue et pagination", () => {
  test("propose au moins 50 magasins aux identifiants uniques", () => {
    expect(STORE_CATALOG.length).toBeGreaterThanOrEqual(50);
    expect(new Set(STORE_CATALOG.map((store) => store.id)).size).toBe(STORE_CATALOG.length);
  });

  test("filtre par nom sans tenir compte des accents, puis pagine", async () => {
    const first = await fetchStores({ query: "lumiere", page: 1, pageSize: 2 });
    const second = await fetchStores({ query: "lumiere", page: 2, pageSize: 2 });

    expect(first.total).toBeGreaterThan(2);
    expect(first.items).toHaveLength(2);
    expect(first.hasMore).toBe(true);
    expect(first.items.every((store) => store.name.includes("Lumière"))).toBe(true);
    expect(second.items[0]?.id).not.toBe(first.items[0]?.id);
    expect(second.page).toBe(2);
  });

  test("signale un magasin inconnu", async () => {
    await expect(fetchStore("inconnu")).rejects.toBeInstanceOf(StoreNotFoundError);
  });
});
