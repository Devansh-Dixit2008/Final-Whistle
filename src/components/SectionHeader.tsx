// Header above a group of matches: competition emblem, name and country.
// Tapping it can open the League screen.

import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fontSize, spacing } from "../constants/theme";
import { TeamCrest } from "./TeamCrest";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  emblem?: string | null;
  onPress?: () => void;
};

export function SectionHeader({ title, subtitle, emblem, onPress }: SectionHeaderProps) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={styles.header}>
      <TeamCrest uri={emblem} size={20} />
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    backgroundColor: colors.background,
  },
  texts: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: "700",
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
  },
});
