import AsyncStorage from "@react-native-async-storage/async-storage";
import { isStore, type Store } from "@/features/stores/types";

const STORAGE_KEY = "storetracker.favorites.v1";

export async function readFavorites(): Promise<Store[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (raw === null) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    throw new Error("Les favoris enregistrés sont illisibles.");
  }

  if (!Array.isArray(parsed) || !parsed.every(isStore)) {
    throw new Error("Les favoris enregistrés sont illisibles.");
  }

  return parsed;
}

export async function writeFavorites(stores: readonly Store[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(stores));
}
