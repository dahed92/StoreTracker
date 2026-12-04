import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect } from "react";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { ErrorState } from "@/components/ErrorState";
import { FavoriteButton } from "@/components/FavoriteButton";
import { LoadingState } from "@/components/LoadingState";
import { StoreHours } from "@/components/StoreHours";
import { StoreMap } from "@/components/StoreMap";
import { useFavorites } from "@/features/favorites/FavoritesProvider";
import { useStore } from "@/features/stores/useStore";
import { colors } from "@/theme/colors";
import { contentPadding, mapHeight } from "@/theme/layout";

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default function StoreDetailScreen() {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const padding = contentPadding(width);
  const { id: rawId } = useLocalSearchParams<{ id?: string | string[] }>();
  const id = firstParam(rawId);
  const { store, status, error, reload } = useStore(id);
  const favorites = useFavorites();

  useEffect(() => {
    if (store) navigation.setOptions({ title: store.name });
  }, [navigation, store]);

  if (status === "loading") return <LoadingState label="Chargement du magasin" />;
  if (status === "error" || !store) {
    return (
      <ErrorState
        message={error ?? "Impossible de charger le magasin."}
        onRetry={() => void reload()}
      />
    );
  }

  const selected = favorites.isFavorite(store.id);
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${store.latitude},${store.longitude}`;

  return (
    <View style={styles.screen}>
      <StoreMap store={store} height={mapHeight(width)} />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingHorizontal: padding }]}
        keyboardShouldPersistTaps="handled"
      >
        <Text accessibilityRole="header" style={styles.name}>
          {store.name}
        </Text>
        <Text style={styles.address}>{store.address}</Text>
        <Text style={styles.address}>
          {store.postalCode} {store.city}
        </Text>

        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`Appeler le ${store.phone}`}
          onPress={() => void Linking.openURL(`tel:${store.phone.replace(/\s/g, "")}`)}
          style={({ pressed }) => [styles.link, pressed && styles.pressed]}
        >
          <Text style={styles.linkLabel}>{store.phone}</Text>
        </Pressable>

        <FavoriteButton
          selected={selected}
          disabled={favorites.status === "loading"}
          onPress={() => favorites.toggle(store)}
        />
        {favorites.error ? <Text style={styles.favoriteError}>{favorites.error}</Text> : null}

        <StoreHours hours={store.hours} />

        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`Ouvrir l'itinéraire vers ${store.name}`}
          onPress={() => void Linking.openURL(directionsUrl)}
          style={({ pressed }) => [styles.directions, pressed && styles.pressed]}
        >
          <Text style={styles.directionsLabel}>Itinéraire</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: 20,
    paddingBottom: 32,
    gap: 12,
  },
  name: {
    color: colors.navy,
    fontSize: 24,
    fontWeight: "700",
  },
  address: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 22,
  },
  link: {
    minHeight: 44,
    justifyContent: "center",
  },
  linkLabel: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: "700",
  },
  favoriteError: {
    color: colors.danger,
    fontSize: 14,
  },
  directions: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  directionsLabel: {
    color: colors.navy,
    fontSize: 16,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.7,
  },
});
