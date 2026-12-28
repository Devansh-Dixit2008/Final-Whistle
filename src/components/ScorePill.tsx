// Shows the right thing in the middle of a match row:
//   live      -> red pill with the score
//   finished  -> score, with "FT" underneath
//   postponed -> "PPD" (and similar short labels)
//   upcoming  -> kick-off time
// Every screen that shows a match uses this, so the logic lives in one place.

import { StyleSheet, Text, View } from "react-native";
import type { Match } from "../api/types";
import { colors, fontSize, radius, spacing } from "../constants/theme";
import { kickoffTime } from "../utils/date";
import { isFinished, isLive, statusShortLabel } from "../utils/match";

type ScorePillProps = {
  match: Match;
  large?: boolean; // bigger version for the Match screen header
};

export function ScorePill({ match, large = false }: ScorePillProps) {
  const { status, score, utcDate } = match;
  const home = score.fullTime.home ?? 0;
  const away = score.fullTime.away ?? 0;
  const textStyle = [styles.text, large && styles.textLarge];

  if (isLive(status)) {
    return (
      <View style={styles.wrapper}>
        <View style={[styles.pill, styles.livePill]}>
          <Text style={textStyle}>
            {home} - {away}
          </Text>
        </View>
        <Text style={[styles.caption, styles.liveCaption]}>{statusShortLabel(status) ?? "LIVE"}</Text>
      </View>
    );
  }

  if (isFinished(status)) {
    return (
      <View style={styles.wrapper}>
        <View style={styles.pill}>
          <Text style={textStyle}>
            {home} - {away}
          </Text>
        </View>
        <Text style={styles.caption}>FT</Text>
      </View>
    );
  }

  const label = statusShortLabel(status);
  if (label) {
    return (
      <View style={styles.wrapper}>
        <Text style={[styles.caption, styles.problem]}>{label}</Text>
      </View>
    );
  }

  // Scheduled / timed
  return (
    <View style={styles.wrapper}>
      <Text style={textStyle}>{kickoffTime(utcDate)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    minWidth: 64,
  },
  pill: {
    backgroundColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  livePill: {
    backgroundColor: colors.live,
  },
  text: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: "700",
  },
  textLarge: {
    fontSize: fontSize.xl,
  },
  caption: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  liveCaption: {
    color: colors.live,
    fontWeight: "700",
  },
  problem: {
    color: colors.loss,
    fontWeight: "700",
  },
});
