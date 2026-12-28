// FOLLOWING TAB: teams the user follows (from the Zustand store).
// Reuses TeamRow, the same component the League table should use.

import { useRouter } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import { EmptyView } from "../../components/StateViews";
import { TeamRow } from "../../components/TeamRow";
import { colors, spacing } from "../../constants/theme";
import { useFollowing } from "../../store/following";

export default function FollowingScreen() {
  const router = useRouter();
  const teams = useFollowing((state) => state.teams); // re-renders when teams change

  if (teams.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyView message="You're not following any teams yet. Open a team and tap the star." />
      </View>
    );
  }

  // TODO (31 Dec): under each team, show its next match (useTeamMatches(id, "SCHEDULED")).

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.list}
      data={teams}
      keyExtractor={(t) => String(t.id)}
      renderItem={({ item }) => (
        <TeamRow name={item.name} crest={item.crest} onPress={() => router.push(`/team/${item.id}`)} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.lg,
  },
});
