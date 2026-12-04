import { useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { SearchField } from "@/components/SearchField";
import { StoreList } from "@/components/StoreList";
import { useStoreList } from "@/features/stores/useStoreList";
import { formatStoreCount } from "@/features/stores/search";
import type { Store } from "@/features/stores/types";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { colors } from "@/theme/colors";
import { contentPadding } from "@/theme/layout";

export default function StoreListScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const padding = contentPadding(width);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 300);
  const { stores, total, status, error, refresh, loadMore } = useStoreList(debouncedQuery);

  const openStore = useCallback(
    (store: Store) => {
      router.push({ pathname: "/store/[id]", params: { id: store.id } });
    },
    [router],
  );

  const handleEndReached = useCallback(() => {
    if (status === "error") return;
    loadMore();
  }, [loadMore, status]);

  const footer = useMemo(() => {
    if (status === "loadingMore") return <LoadingState compact label="Chargement de la suite" />;
    if (status === "error" && error) {
      return <ErrorState compact message={error} onRetry={() => void loadMore()} />;
    }
    return null;
  }, [error, loadMore, status]);

  const showInitialLoading = status === "loading" && stores.length === 0;
  const showInitialError = status === "error" && stores.length === 0;
  const showEmpty = status === "ready" && stores.length === 0;
  const trimmedQuery = debouncedQuery.trim();

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingHorizontal: padding }]}>
        <SearchField value={query} onChangeText={setQuery} />
        {!showInitialLoading && !showInitialError ? (
          <Text accessibilityLiveRegion="polite" style={styles.count}>
            {formatStoreCount(total)}
          </Text>
        ) : null}
      </View>

      {showInitialLoading ? <LoadingState label="Chargement des magasins" /> : null}
      {showInitialError ? (
        <ErrorState
          message={error ?? "Impossible de charger les magasins."}
          onRetry={() => void refresh()}
        />
      ) : null}
      {showEmpty ? (
        <EmptyState
          title="Aucun résultat"
          message={
            trimmedQuery
              ? `Aucun magasin ne correspond à « ${trimmedQuery} ».`
              : "Aucun magasin n'est disponible."
          }
        />
      ) : null}
      {stores.length > 0 ? (
        <StoreList
          stores={stores}
          onPressStore={openStore}
          horizontalPadding={padding}
          refreshing={status === "refreshing"}
          onRefresh={() => void refresh()}
          onEndReached={handleEndReached}
          footer={footer}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 12,
    paddingBottom: 10,
    gap: 8,
  },
  count: {
    color: colors.muted,
    fontSize: 13,
  },
});
