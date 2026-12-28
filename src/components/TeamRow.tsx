// Crest + team name in a row, with optional content on the left
// (e.g. table position) and right (e.g. points, a follow button).
// Reuse this for league tables, followed teams, search results...

import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fontSize, spacing } from "../constants/theme";
import { TeamCrest } from "./TeamCrest";

type TeamRowProps = {
  name: string;
  crest?: string | null;
  left?: ReactNode;
  right?: ReactNode;
  onPress?: () => void; // if given, the row is tappable
};

export function TeamRow({ name, crest, left, right, onPress }: TeamRowProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {left}
      <TeamCrest uri={crest} size={22} />
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
      {right && <View style={styles.right}>{right}</View>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  pressed: {
    opacity: 0.6,
  },
  name: {
    flex: 1, // takes all the space left, pushing `right` to the edge
    color: colors.text,
    fontSize: fontSize.md,
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
});
