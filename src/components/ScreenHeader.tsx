// Big header at the top of the Team and League screens:
// large crest/emblem, name, and a subtitle (country, founded, ...).

import { StyleSheet, Text, View } from "react-native";
import { colors, fontSize, spacing } from "../constants/theme";
import { TeamCrest } from "./TeamCrest";

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  image?: string | null;
};

export function ScreenHeader({ title, subtitle, image }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <TeamCrest uri={image} size={64} />
      <Text style={styles.title}>{title}</Text>
      {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: fontSize.xl,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: fontSize.sm,
  },
});
