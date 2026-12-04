import { STORE_CATALOG } from "./catalog";
import { readNonNegativeInt, readStoresApiUrl } from "./env";
import { normalizeSearch } from "./search";
import { isStore, isStorePage, type Store, type StorePage, type StoreQuery } from "./types";

export class StoreNotFoundError extends Error {
  constructor(id: string) {
    super(`Ce magasin est introuvable (${id}).`);
    this.name = "StoreNotFoundError";
  }
}

async function wait(ms: number): Promise<void> {
  if (ms <= 0) return;
  await new Promise((resolve) => setTimeout(resolve, ms));
}

function mockPage({ query, page, pageSize }: StoreQuery): StorePage {
  const safePage = page < 1 ? 1 : page;
  const needle = normalizeSearch(query);
  const filtered = needle
    ? STORE_CATALOG.filter((store) => normalizeSearch(store.name).includes(needle))
    : STORE_CATALOG;
  const start = (safePage - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);

  return {
    items: [...items],
    page: safePage,
    pageSize,
    total: filtered.length,
    hasMore: start + items.length < filtered.length,
  };
}

function apiUrl(base: string, id?: string): URL {
  let url: URL;
  try {
    url = new URL(base);
  } catch {
    throw new Error("EXPO_PUBLIC_STORES_API_URL n'est pas une URL valide.");
  }

  if (id) {
    url.pathname = `${url.pathname.replace(/\/$/, "")}/${encodeURIComponent(id)}`;
  }
  return url;
}

async function readJson(response: Response): Promise<unknown> {
  if (!response.ok) {
    throw new Error(`Le service a répondu ${response.status}.`);
  }
  return response.json() as Promise<unknown>;
}

async function fetchRemotePage(base: string, query: StoreQuery): Promise<StorePage> {
  const url = apiUrl(base);
  url.searchParams.set("q", query.query);
  url.searchParams.set("page", String(query.page));
  url.searchParams.set("pageSize", String(query.pageSize));

  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("Le service des magasins est indisponible.");
  }

  const body = await readJson(response);
  if (!isStorePage(body)) {
    throw new Error("La réponse du service est invalide.");
  }
  return body;
}

async function fetchRemoteStore(base: string, id: string): Promise<Store> {
  let response: Response;
  try {
    response = await fetch(apiUrl(base, id));
  } catch {
    throw new Error("Le service des magasins est indisponible.");
  }

  if (response.status === 404) throw new StoreNotFoundError(id);
  const body = await readJson(response);
  if (!isStore(body)) throw new Error("La réponse du service est invalide.");
  return body;
}

export async function fetchStores(query: StoreQuery): Promise<StorePage> {
  const remote = readStoresApiUrl();
  if (remote) return fetchRemotePage(remote, query);

  await wait(readNonNegativeInt("EXPO_PUBLIC_STORES_API_DELAY_MS", 350));
  return mockPage(query);
}

export async function fetchStore(id: string): Promise<Store> {
  const remote = readStoresApiUrl();
  if (remote) return fetchRemoteStore(remote, id);

  await wait(readNonNegativeInt("EXPO_PUBLIC_STORES_API_DELAY_MS", 350));
  const store = STORE_CATALOG.find((item) => item.id === id);
  if (!store) throw new StoreNotFoundError(id);
  return store;
}
