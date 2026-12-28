// MATCHES SCREEN (fully built). This is the reference pattern for every screen:
//   1. get params / state
//   2. call a query hook from api/queries.ts
//   3. handle loading -> error -> empty
//   4. shape the data (filter, group)
//   5. render it with reusable components
// Read it until you can explain every line, then build the other screens the same way.

import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { RefreshControl, SectionList, StyleSheet, View } from "react-native";
import { useMatchesRange } from "../../api/queries";
import { DateStrip } from "../../components/DateStrip";
import { MatchRow } from "../../components/MatchRow";
import { SectionHeader } from "../../components/SectionHeader";
import { EmptyView, ErrorView, LoadingView } from "../../components/StateViews";
import { colors } from "../../constants/theme";
import { addDays, isSameLocalDay, toISODate } from "../../utils/date";
import { groupByCompetition } from "../../utils/match";

const DAYS_BACK = 1; // show yesterday
const DAYS_AHEAD = 5; // ...up to 5 days ahead

export default function MatchesScreen() {
  const router = useRouter();

  // The list of days for the strip. useMemo: build it once, not on every render.
  const days = useMemo(
    () => Array.from({ length: DAYS_BACK + DAYS_AHEAD + 1 }, (_, i) => addDays(new Date(), i - DAYS_BACK)),
    [],
  );
  const [selectedIndex, setSelectedIndex] = useState(DAYS_BACK); // start on "Today"

  // ONE request for the whole range (saves our 10-per-minute limit).
  // dateTo is set one day past the last day so the last day is fully included.
  const dateFrom = toISODate(days[0]);
  const dateTo = toISODate(addDays(days[days.length - 1], 1));
  const { data, isLoading, isError, error, refetch, isRefetching } = useMatchesRange(dateFrom, dateTo);

  // Keep only the selected day's matches, then group by competition.
  const sections = useMemo(() => {
    const day = days[selectedIndex];
    const matches = (data?.matches ?? []).filter((m) => isSameLocalDay(m.utcDate, day));
    return groupByCompetition(matches);
  }, [data, days, selectedIndex]);

  function renderContent() {
    if (isLoading) return <LoadingView />;
    if (isError) return <ErrorView message={error?.message} onRetry={refetch} />;
    if (sections.length === 0) return <EmptyView message="No matches on this day." />;

    return (
      <SectionList
        sections={sections}
        keyExtractor={(match) => String(match.id)}
        renderSectionHeader={({ section }) => (
          <SectionHeader
            title={section.title}
            subtitle={section.area}
            emblem={section.emblem}
            onPress={() => router.push(`/league/${section.code}`)}
          />
        )}
        renderItem={({ item }) => <MatchRow match={item} onPress={() => router.push(`/match/${item.id}`)} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        stickySectionHeadersEnabled={false}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={colors.primary} />
        }
      />
    );
  }

  return (
    <View style={styles.screen}>
      <DateStrip days={days} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
});
