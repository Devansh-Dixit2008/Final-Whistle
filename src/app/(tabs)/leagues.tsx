// LEAGUES TAB: the 12 free-tier competitions. Tap one to open its League screen.
// No API call needed: the list is a constant.

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { COMPETITIONS } from "../../constants/competitions";
import { colors, fontSize, spacing } from "../../constants/theme";

export default function LeaguesScreen() {
  const router = useRouter();

  // TODO (31 Dec): add a search box above the list that filters by name.

  return (
    <FlatList
      style={styles.screen}
      data={COMPETITIONS}
      keyExtractor={(c) => c.code}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => (
        <Pressable
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          onPress={() => router.push(`/league/${item.code}`)}
        >
          <Ionicons name="trophy-outline" size={20} color={colors.primary} />
          <View style={styles.texts}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.area}>{item.area}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.card,
  },
  pressed: {
    opacity: 0.6,
  },
  texts: {
    flex: 1,
  },
  name: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: "600",
  },
  area: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
});
