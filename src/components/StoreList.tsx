import { useCallback, type ReactElement } from "react";
import {
  FlatList,
  Platform,
  RefreshControl,
  StyleSheet,
  View,
  type ListRenderItem,
} from "react-native";
import type { Store } from "@/features/stores/types";
import { colors } from "@/theme/colors";
import { LIST_GAP, STORE_CARD_HEIGHT } from "@/theme/layout";
import { StoreCard } from "./StoreCard";

interface StoreListProps {
  stores: readonly Store[];
  onPressStore: (store: Store) => void;
  horizontalPadding: number;
  refreshing?: boolean;
  onRefresh?: () => void;
  onEndReached?: () => void;
  footer?: ReactElement | null;
}

const keyExtractor = (item: Store): string => item.id;

function getItemLayout(_data: ArrayLike<Store> | null | undefined, index: number) {
  return {
    length: STORE_CARD_HEIGHT,
    offset: (STORE_CARD_HEIGHT + LIST_GAP) * index,
    index,
  };
}

function ItemSeparator() {
  return <View style={styles.separator} />;
}

export function StoreList({
  stores,
  onPressStore,
  horizontalPadding,
  refreshing = false,
  onRefresh,
  onEndReached,
  footer = null,
}: StoreListProps) {
  const renderItem = useCallback<ListRenderItem<Store>>(
    ({ item }) => <StoreCard store={item} onPress={onPressStore} />,
    [onPressStore],
  );

  return (
    <FlatList
      style={styles.list}
      data={stores as Store[]}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemLayout={getItemLayout}
      ItemSeparatorComponent={ItemSeparator}
      contentContainerStyle={{
        paddingHorizontal: horizontalPadding,
        paddingBottom: 24,
      }}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      initialNumToRender={10}
      maxToRenderPerBatch={8}
      windowSize={7}
      updateCellsBatchingPeriod={50}
      removeClippedSubviews={Platform.OS === "android"}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.4}
      ListFooterComponent={footer ?? undefined}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.accent}
            colors={[colors.accent]}
            accessibilityLabel="Actualiser la liste"
          />
        ) : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  separator: {
    height: LIST_GAP,
  },
});
