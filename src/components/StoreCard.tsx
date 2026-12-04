import Ionicons from "@expo/vector-icons/Ionicons";
import { memo, useCallback } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Store } from "@/features/stores/types";
import { colors } from "@/theme/colors";
import { STORE_CARD_HEIGHT } from "@/theme/layout";

interface StoreCardProps {
  store: Store;
  onPress: (store: Store) => void;
}

function StoreCardComponent({ store, onPress }: StoreCardProps) {
  const handlePress = useCallback(() => onPress(store), [onPress, store]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${store.name}, ${store.postalCode} ${store.city}`}
      accessibilityHint="Affiche la fiche du magasin"
      onPress={handlePress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.copy}>
        <Text style={styles.name} numberOfLines={1}>
          {store.name}
        </Text>
        <Text style={styles.city} numberOfLines={1}>
          {store.postalCode} {store.city}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.muted} />
    </Pressable>
  );
}

export const StoreCard = memo(StoreCardComponent);

const styles = StyleSheet.create({
  card: {
    height: STORE_CARD_HEIGHT,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  pressed: {
    opacity: 0.72,
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: colors.navy,
    fontSize: 16,
    fontWeight: "700",
  },
  city: {
    color: colors.muted,
    fontSize: 14,
  },
});
