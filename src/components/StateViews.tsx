// What a screen shows while data is loading, when it failed, or when there
// is nothing to show. Every screen uses these, so all three states look the
// same everywhere.

import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fontSize, radius, spacing } from "../constants/theme";

export function LoadingView() {
  // TODO (polish day): replace the spinner with skeleton rows
  return (
    <View style={styles.center}>
      <ActivityIndicator color={colors.primary} />
    </View>
  );
}

type ErrorViewProps = {
  message?: string;
  onRetry?: () => void;
};

export function ErrorView({ message = "Something went wrong.", onRetry }: ErrorViewProps) {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>{message}</Text>
      {onRetry && (
        <Pressable onPress={onRetry} style={styles.button}>
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      )}
    </View>
  );
}

export function EmptyView({ message }: { message: string }) {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.md,
  },
  text: {
    color: colors.textMuted,
    fontSize: fontSize.md,
    textAlign: "center",
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  buttonText: {
    color: colors.background,
    fontWeight: "700",
  },
});
