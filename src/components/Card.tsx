// A rounded box with an optional title. Used for every grouped block of
// content (match info, head-to-head, team stats...), so they all look alike.

import type { ReactNode } from "react";
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { colors, fontSize, radius, spacing } from "../constants/theme";

type CardProps = {
  title?: string;
  children: ReactNode; // whatever you put between <Card> and </Card>
  style?: StyleProp<ViewStyle>; // lets a screen add extra styles
};

export function Card({ title, children, style }: CardProps) {
  return (
    <View style={[styles.card, style]}>
      {!!title && <Text style={styles.title}>{title}</Text>}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: "700",
    marginBottom: spacing.md,
  },
});
