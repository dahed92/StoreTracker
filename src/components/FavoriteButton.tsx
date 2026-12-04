import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "@/theme/colors";

interface FavoriteButtonProps {
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
}

export function FavoriteButton({ selected, onPress, disabled = false }: FavoriteButtonProps) {
  const label = selected ? "Retirer des favoris" : "Ajouter aux favoris";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      accessibilityLiveRegion="polite"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        selected && styles.selected,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Ionicons
        name={selected ? "heart" : "heart-outline"}
        size={20}
        color={selected ? colors.favorite : colors.surface}
      />
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: colors.accent,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 16,
  },
  selected: {
    backgroundColor: colors.favoriteSurface,
    borderWidth: 1,
    borderColor: colors.favorite,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.75,
  },
  label: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: "700",
  },
  selectedLabel: {
    color: colors.favorite,
  },
});
