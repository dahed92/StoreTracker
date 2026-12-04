import { useRouter } from "expo-router";
import { useCallback } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { StoreList } from "@/components/StoreList";
import { useFavorites } from "@/features/favorites/FavoritesProvider";
import type { Store } from "@/features/stores/types";
import { colors } from "@/theme/colors";
import { contentPadding } from "@/theme/layout";

export default function FavoritesScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { favorites, status, error, reload } = useFavorites();

  const openStore = useCallback(
    (store: Store) => {
      router.push({ pathname: "/store/[id]", params: { id: store.id } });
    },
    [router],
  );

  return (
    <View style={styles.screen}>
      {status === "loading" ? <LoadingState label="Chargement des favoris" /> : null}
      {status === "error" ? (
        <ErrorState
          message={error ?? "Impossible de lire les favoris."}
          onRetry={() => void reload()}
        />
      ) : null}
      {status === "ready" && favorites.length === 0 ? (
        <EmptyState
          title="Aucun favori"
          message="Ajoutez un magasin depuis sa fiche pour le retrouver ici, même hors ligne."
        />
      ) : null}
      {status === "ready" && favorites.length > 0 ? (
        <StoreList
          stores={favorites}
          onPressStore={openStore}
          horizontalPadding={contentPadding(width)}
          refreshing={false}
          onRefresh={() => void reload()}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 12,
  },
});
