// Horizontal row of day chips ("Yesterday", "Today", "Tomorrow", ...).
// The selected day is controlled by the parent screen (it holds the state),
// this component just shows it and reports taps through onSelect.

import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { colors, fontSize, radius, spacing } from "../constants/theme";
import { dayLabel } from "../utils/date";

type DateStripProps = {
  days: Date[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export function DateStrip({ days, selectedIndex, onSelect }: DateStripProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.strip}
      style={styles.container}
    >
      {days.map((day, index) => {
        const selected = index === selectedIndex;
        return (
          <Pressable
            key={day.toISOString()}
            onPress={() => onSelect(index)}
            style={[styles.chip, selected && styles.chipSelected]}
          >
            <Text style={[styles.label, selected && styles.labelSelected]}>{dayLabel(day)}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 0, // stop the ScrollView from stretching vertically
  },
  strip: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
  },
  chipSelected: {
    backgroundColor: colors.primary,
  },
  label: {
    color: colors.textMuted,
    fontSize: fontSize.sm,
    fontWeight: "600",
  },
  labelSelected: {
    color: colors.background,
  },
});
