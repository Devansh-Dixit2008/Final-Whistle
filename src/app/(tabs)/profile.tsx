// PROFILE TAB: shows who is logged in and the log-out button.
// After logout(), user becomes null and Stack.Protected sends us to /login.

import { Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "../../components/Card";
import { colors, fontSize, radius, spacing } from "../../constants/theme";
import { useAuth } from "../../context/AuthContext";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.screen}>
      <Card title="Signed in as">
        <Text style={styles.email}>{user?.email}</Text>
      </Card>

      <Pressable style={styles.button} onPress={logout}>
        <Text style={styles.buttonText}>Log out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: spacing.lg,
    backgroundColor: colors.background,
  },
  email: {
    color: colors.textMuted,
    fontSize: fontSize.md,
  },
  button: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: "center",
  },
  buttonText: {
    color: colors.loss,
    fontWeight: "700",
  },
});
