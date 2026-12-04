import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { useFavorites } from "@/features/favorites/FavoritesProvider";
import { colors } from "@/theme/colors";

export default function TabLayout() {
  const { favorites, status } = useFavorites();
  const badge = status === "ready" && favorites.length > 0 ? favorites.length : undefined;

  return (
    <Tabs
      screenOptions={{
        headerShadowVisible: false,
        headerTintColor: colors.navy,
        headerStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Magasins",
          tabBarAccessibilityLabel: "Liste des magasins",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="list-outline"
              color={typeof color === "string" ? color : colors.accent}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: "Favoris",
          tabBarAccessibilityLabel: "Magasins favoris",
          tabBarBadge: badge,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="heart-outline"
              color={typeof color === "string" ? color : colors.accent}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
