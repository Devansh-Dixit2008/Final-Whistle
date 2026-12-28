// LEAGUE SCREEN (partly built: header done; table and tabs are yours on 30 Dec).
// /league/PL -> code = "PL"

import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { useStandings } from "../../api/queries";
import { Card } from "../../components/Card";
import { ScreenHeader } from "../../components/ScreenHeader";
import { ErrorView, LoadingView } from "../../components/StateViews";
import { colors } from "../../constants/theme";

export default function LeagueScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { data, isLoading, isError, error, refetch } = useStandings(code);

  if (isLoading) return <LoadingView />;
  if (isError || !data) return <ErrorView message={error?.message} onRetry={refetch} />;

  // Leagues have one "TOTAL" table; cups (CL, WC, EC) have one per group.
  const totalTables = data.standings.filter((s) => s.type === "TOTAL");

  return (
    <ScrollView style={styles.screen}>
      <Stack.Screen options={{ title: data.competition.name }} />
      <ScreenHeader title={data.competition.name} subtitle={data.area.name} image={data.competition.emblem} />

      {/*
        TODO (30 Dec): TABS
          A row of 3 chips: Table / Fixtures / Top scorers, with
          const [tab, setTab] = useState<"table" | "fixtures" | "scorers">("table")
          and show a different section for each (conditional rendering).
          You can reuse the chip style idea from DateStrip.

        TODO (30 Dec): TABLE
          For each table in totalTables (one card per group in cups):
            header row: #  Team  P  GD  Pts
            each row: <TeamRow left={position} name crest right={P, GD, Pts}
                       onPress={() => router.push(`/team/${row.team.id}`)} />
          Bonus: colour the position for top-4 / relegation places.

        TODO (30 Dec): FIXTURES  -> useCompetitionMatches(code), MatchRow
        TODO (30 Dec): TOP SCORERS -> useScorers(code), name + team + goals
      */}
      <Card title="Table">
        <Text style={styles.todo}>
          TODO: {totalTables.length} table(s) loaded with {totalTables[0]?.table.length ?? 0} teams. Render them
          with TeamRow.
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  todo: {
    color: colors.textMuted,
    fontStyle: "italic",
  },
});
