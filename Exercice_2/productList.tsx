import React, { memo, useEffect, useMemo, useState } from "react";
import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export interface Product {
  id: string;
  name: string;
  price: number;
}

interface ProductListProps {
  products: Product[];
}

interface ProductItemProps {
  name: string;
  price: number;
}

const ITEM_HEIGHT = 56;
const FILTER_DEBOUNCE_MS = 200;

function useDebouncedValue(value: string, delayMs: number): string {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timeoutId);
  }, [value, delayMs]);

  return debounced;
}

function ProductItemComponent({
  name,
  price,
}: ProductItemProps): React.JSX.Element {
  return (
    <View style={styles.item}>
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
      <Text style={styles.price}>{price} €</Text>
    </View>
  );
}

const ProductItem = memo(ProductItemComponent);

const keyExtractor = (item: Product): string => item.id;

const getItemLayout = (
  _data: ArrayLike<Product> | null | undefined,
  index: number,
) => ({
  length: ITEM_HEIGHT,
  offset: ITEM_HEIGHT * index,
  index,
});

const renderItem: ListRenderItem<Product> = ({ item }) => (
  <ProductItem name={item.name} price={item.price} />
);

export const ProductList = ({
  products,
}: ProductListProps): React.JSX.Element => {
  const [filter, setFilter] = useState("");
  const debouncedFilter = useDebouncedValue(filter, FILTER_DEBOUNCE_MS);

  const filtered = useMemo<Product[]>(() => {
    const q = debouncedFilter.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, debouncedFilter]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Rechercher…"
        value={filter}
        onChangeText={setFilter}
      />
      <FlatList<Product>
        style={styles.list}
        data={filtered}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        initialNumToRender={12}
        maxToRenderPerBatch={10}
        windowSize={7}
        removeClippedSubviews
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { flex: 1 },
  input: {
    height: 44,
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  item: {
    height: ITEM_HEIGHT,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  name: { flex: 1, marginRight: 8 },
  price: { fontWeight: "600" },
});
