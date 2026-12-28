// Root layout: wraps EVERY screen.
//  1. QueryClientProvider -> lets any screen use TanStack Query hooks
//  2. AuthProvider        -> lets any screen use useAuth()
//  3. Stack.Protected     -> logged-out users can only reach /login,
//                            logged-in users can't go back to /login

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ApiError } from "../api/client";
import { colors } from "../constants/theme";
import { AuthProvider, useAuth } from "../context/AuthContext";

// Created once, outside the component, so it isn't recreated on every render.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Retry a rate-limited request (429) up to 2 times; other errors once.
      retry: (failureCount, error) =>
        error instanceof ApiError && error.status === 429 ? failureCount < 2 : failureCount < 1,
      // Wait 20 s before retrying a 429, 1 s for anything else.
      retryDelay: (_attempt, error) =>
        error instanceof ApiError && error.status === 429 ? 20000 : 1000,
    },
  },
});

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </AuthProvider>
    </QueryClientProvider>
  );
}

function RootNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) return null; // TODO: show a splash / loading screen

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      {/* Only when logged in */}
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="match/[id]" options={{ title: "Match" }} />
        <Stack.Screen name="team/[id]" options={{ title: "Team" }} />
        <Stack.Screen name="league/[code]" options={{ title: "League" }} />
      </Stack.Protected>

      {/* Only when logged out */}
      <Stack.Protected guard={!user}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
