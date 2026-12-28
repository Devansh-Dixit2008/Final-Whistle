// A team crest or competition emblem.
// Uses expo-image instead of React Native's Image because many
// football-data.org crests are .svg files, which RN's Image can't show.

import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";
import { colors } from "../constants/theme";

type TeamCrestProps = {
  uri?: string | null;
  size?: number; // default 24
};

export function TeamCrest({ uri, size = 24 }: TeamCrestProps) {
  // No image? Show a grey circle so the layout doesn't jump.
  if (!uri) {
    return <View style={[styles.placeholder, { width: size, height: size, borderRadius: size / 2 }]} />;
  }

  return <Image source={{ uri }} style={{ width: size, height: size }} contentFit="contain" />;
}

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: colors.border,
  },
});
