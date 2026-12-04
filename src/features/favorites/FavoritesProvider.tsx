import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Store } from "@/features/stores/types";
import { readFavorites, writeFavorites } from "./storage";

type FavoritesStatus = "loading" | "ready" | "error";

interface FavoritesContextValue {
  favorites: Store[];
  status: FavoritesStatus;
  error: string | null;
  isFavorite: (id: string) => boolean;
  toggle: (store: Store) => void;
  reload: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Store[]>([]);
  const [status, setStatus] = useState<FavoritesStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const favoritesRef = useRef<Store[]>([]);
  const writeVersion = useRef(0);

  const reload = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const stored = await readFavorites();
      favoritesRef.current = stored;
      setFavorites(stored);
      setStatus("ready");
    } catch (cause) {
      setStatus("error");
      setError(cause instanceof Error ? cause.message : "Impossible de lire les favoris.");
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const isFavorite = useCallback(
    (id: string) => favorites.some((store) => store.id === id),
    [favorites],
  );

  const toggle = useCallback((store: Store) => {
    const current = favoritesRef.current;
    const next = current.some((item) => item.id === store.id)
      ? current.filter((item) => item.id !== store.id)
      : [store, ...current];

    favoritesRef.current = next;
    setFavorites(next);
    setStatus("ready");

    const version = ++writeVersion.current;
    void writeFavorites(next)
      .then(() => {
        if (version === writeVersion.current) setError(null);
      })
      .catch(() => {
        if (version !== writeVersion.current) return;
        setError("Impossible d'enregistrer les favoris sur cet appareil.");
      });
  }, []);

  const value = useMemo(
    () => ({ favorites, status, error, isFavorite, toggle, reload }),
    [error, favorites, isFavorite, reload, status, toggle],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const value = useContext(FavoritesContext);
  if (!value) {
    throw new Error("useFavorites doit être utilisé dans FavoritesProvider.");
  }
  return value;
}
