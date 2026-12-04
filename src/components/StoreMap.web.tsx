import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";
import type { Store } from "@/features/stores/types";
import { colors } from "@/theme/colors";

interface StoreMapProps {
  store: Store;
  height: number;
}

export function StoreMap({ store, height }: StoreMapProps) {
  return (
    <View
      style={[styles.fallback, { height }]}
      accessibilityLabel={`Position de ${store.name}, ${store.latitude.toFixed(4)}, ${store.longitude.toFixed(4)}`}
    >
      <Ionicons name="map-outline" size={28} color={colors.accent} />
      <Text style={styles.title}>Carte disponible sur iOS et Android</Text>
      <Text style={styles.coords}>
        {store.latitude.toFixed(4)}, {store.longitude.toFixed(4)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#E4EFEA",
    padding: 16,
  },
  title: {
    color: colors.navy,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  coords: {
    color: colors.muted,
    fontSize: 14,
  },
});
