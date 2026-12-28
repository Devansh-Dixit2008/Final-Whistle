// MATCH SCREEN (partly built: header done, the rest is yours on 28 Dec).
// The [id] in the file name is a dynamic route: /match/123 -> id = "123".

import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useMatch } from "../../api/queries";
import { Card } from "../../components/Card";
import { ScorePill } from "../../components/ScorePill";
import { ErrorView, LoadingView } from "../../components/StateViews";
import { TeamCrest } from "../../components/TeamCrest";
import { colors, fontSize, spacing } from "../../constants/theme";

export default function MatchScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>(); // params are always strings
  const matchId = Number(id);
  const { data: match, isLoading, isError, error, refetch } = useMatch(matchId);

  if (isLoading) return <LoadingView />;
  if (isError || !match) return <ErrorView message={error?.message} onRetry={refetch} />;

  return (
    <ScrollView style={styles.screen}>
      {/* Sets the header title from inside the screen */}
      <Stack.Screen options={{ title: match.competition.name }} />

      {/* HEADER: both teams + score/time. Tapping a team opens the Team screen. */}
      <View style={styles.header}>
        <Pressable style={styles.team} onPress={() => router.push(`/team/${match.homeTeam.id}`)}>
          <TeamCrest uri={match.homeTeam.crest} size={56} />
          <Text style={styles.teamName}>{match.homeTeam.shortName}</Text>
        </Pressable>

        <ScorePill match={match} large />

        <Pressable style={styles.team} onPress={() => router.push(`/team/${match.awayTeam.id}`)}>
          <TeamCrest uri={match.awayTeam.crest} size={56} />
          <Text style={styles.teamName}>{match.awayTeam.shortName}</Text>
        </Pressable>
      </View>

      {/*
        TODO (28 Dec): MATCH INFO card
          <Card title="Match info"> with one line each for:
          competition, matchday (match.matchday), date and time (fullDateTime from utils/date),
          venue (match.venue, may be missing), status
          Tip: make a small reusable <InfoRow label="Venue" value="..." /> component.
      */}
      <Card title="Match info">
        <Text style={styles.todo}>TODO: competition, matchday, date and time, venue, status</Text>
      </Card>

      {/*
        TODO (28 Dec): HEAD-TO-HEAD card
          const h2h = useHead2Head(matchId)  (from api/queries)
          show h2h.data.aggregates: wins for each team, draws, total matches,
          then the last few meetings with <MatchRow /> (reuse it!).
      */}
      <Card title="Head-to-head">
        <Text style={styles.todo}>TODO: wins / draws / losses and recent meetings</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.xl,
  },
  team: {
    flex: 1,
    alignItems: "center",
    gap: spacing.sm,
  },
  teamName: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: "600",
    textAlign: "center",
  },
  todo: {
    color: colors.textMuted,
    fontStyle: "italic",
  },
});
