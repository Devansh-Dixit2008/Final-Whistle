// Global store (Zustand) for the teams the user follows.
// Any screen can read or change it, without passing props down.
//
// TODO (31 Dec): make it survive app restarts with Zustand's `persist`
// middleware + AsyncStorage (npx expo install @react-native-async-storage/async-storage).

import { create } from "zustand";

export type FollowedTeam = {
  id: number;
  name: string;
  crest: string;
};

type FollowingState = {
  teams: FollowedTeam[];
  toggleFollow: (team: FollowedTeam) => void;
  isFollowing: (id: number) => boolean;
};

export const useFollowing = create<FollowingState>((set, get) => ({
  teams: [],

  toggleFollow: (team) =>
    set((state) =>
      state.teams.some((t) => t.id === team.id)
        ? { teams: state.teams.filter((t) => t.id !== team.id) } // unfollow
        : { teams: [...state.teams, team] }, // follow
    ),

  isFollowing: (id) => get().teams.some((t) => t.id === id),
}));
