// TEAM SCREEN (partly built: header + follow button done; stats and matches are yours on 29 Dec).

import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useTeam } from "../../api/queries";
import { Card } from "../../components/Card";
import { ScreenHeader } from "../../components/ScreenHeader";
import { ErrorView, LoadingView } from "../../components/StateViews";
import { colors } from "../../constants/theme";
import { useFollowing } from "../../store/following";

export default function TeamScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const teamId = Number(id);
  const { data: team, isLoading, isError, error, refetch } = useTeam(teamId);

  // Read from the global store. Selecting `teams` makes this screen re-render
  // when someone follows or unfollows.
  const followed = useFollowing((s) => s.teams.some((t) => t.id === teamId));
  const toggleFollow = useFollowing((s) => s.toggleFollow);

  if (isLoading) return <LoadingView />;
  if (isError || !team) return <ErrorView message={error?.message} onRetry={refetch} />;

  const subtitle = [team.area.name, team.founded ? `Founded ${team.founded}` : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <ScrollView style={styles.screen}>
      <Stack.Screen
        options={{
          title: team.shortName,
          // A star in the header to follow / unfollow
          headerRight: () => (
            <Pressable onPress={() => toggleFollow({ id: team.id, name: team.name, crest: team.crest })}>
              <Ionicons name={followed ? "star" : "star-outline"} size={22} color={colors.primary} />
            </Pressable>
          ),
        }}
      />

      <ScreenHeader title={team.name} subtitle={subtitle} image={team.crest} />

      {/*
        TODO (29 Dec): STATS card
          const finished = useTeamMatches(teamId, "FINISHED")
          const stats = computeTeamStats(teamId, finished.data?.matches ?? [])   (utils/stats.ts, finish it first!)
          const form = formGuide(teamId, finished.data?.matches ?? [])
          Show W-D-L, goals for/against, clean sheets, and the form as coloured W/D/L pills
          (make a <FormPill result="W" /> component and reuse it).
      */}
      <Card title="Stats">
        <Text style={styles.todo}>TODO: form guide, W-D-L, goals, clean sheets</Text>
      </Card>

      {/*
        TODO (29 Dec): MATCHES cards
          useTeamMatches(teamId, "FINISHED")  -> "Recent results"
          useTeamMatches(teamId, "SCHEDULED") -> "Upcoming"
          Render each with <MatchRow /> and router.push(`/match/${m.id}`) on press.
      */}
      <Card title="Recent results">
        <Text style={styles.todo}>TODO: last 5 results with MatchRow</Text>
      </Card>
      <Card title="Upcoming">
        <Text style={styles.todo}>TODO: next 5 fixtures with MatchRow</Text>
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
