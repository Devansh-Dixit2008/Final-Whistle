// One match in a list:  [Home name  crest]  [ScorePill]  [crest  Away name]
// It only DISPLAYS a match. What happens on tap is decided by the screen
// through the onPress prop, so the same row works on every screen.

import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Match } from "../api/types";
import { colors, fontSize, spacing } from "../constants/theme";
import { ScorePill } from "./ScorePill";
import { TeamCrest } from "./TeamCrest";

type MatchRowProps = {
  match: Match;
  onPress?: () => void;
};

export function MatchRow({ match, onPress }: MatchRowProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={[styles.side, styles.homeSide]}>
        <Text style={[styles.name, styles.homeName]} numberOfLines={1}>
          {match.homeTeam.shortName}
        </Text>
        <TeamCrest uri={match.homeTeam.crest} />
      </View>

      <ScorePill match={match} />

      <View style={styles.side}>
        <TeamCrest uri={match.awayTeam.crest} />
        <Text style={styles.name} numberOfLines={1}>
          {match.awayTeam.shortName}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.card,
  },
  pressed: {
    opacity: 0.6,
  },
  side: {
    flex: 1, // both sides take equal width, so the pill stays centred
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  homeSide: {
    justifyContent: "flex-end",
  },
  name: {
    flexShrink: 1, // long names get cut with "..." instead of pushing things
    color: colors.text,
    fontSize: fontSize.sm,
  },
  homeName: {
    textAlign: "right",
  },
});
