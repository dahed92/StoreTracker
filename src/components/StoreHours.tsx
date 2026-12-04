import { StyleSheet, Text, View } from "react-native";
import { DAY_LABELS, DISPLAY_DAYS, formatHoursRange, isOpenAt } from "@/features/stores/hours";
import type { DayHours } from "@/features/stores/types";
import { colors } from "@/theme/colors";

interface StoreHoursProps {
  hours: readonly DayHours[];
  now?: Date;
}

export function StoreHours({ hours, now = new Date() }: StoreHoursProps) {
  const open = isOpenAt(hours, now);
  const ordered = DISPLAY_DAYS.flatMap((day) => {
    const slot = hours.find((item) => item.day === day);
    return slot ? [slot] : [];
  });

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.title}>
          Horaires
        </Text>
        <Text style={open ? styles.open : styles.closed}>{open ? "Ouvert" : "Fermé"}</Text>
      </View>
      {ordered.map((slot) => (
        <View key={slot.day} style={styles.row}>
          <Text style={styles.day}>{DAY_LABELS[slot.day]}</Text>
          <Text style={styles.range}>{formatHoursRange(slot)}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    color: colors.navy,
    fontSize: 18,
    fontWeight: "700",
  },
  open: {
    color: colors.open,
    fontWeight: "700",
  },
  closed: {
    color: colors.closed,
    fontWeight: "700",
  },
  row: {
    minHeight: 28,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  day: {
    color: colors.text,
    fontSize: 15,
  },
  range: {
    color: colors.muted,
    fontSize: 15,
  },
});
