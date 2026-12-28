// TanStack Query hooks: one per kind of data.
// Screens call these instead of fetch(). TanStack Query then:
//   - caches the result under its queryKey,
//   - gives you isLoading / isError / data for free,
//   - reuses cached data instead of refetching (until staleTime passes).
// staleTime matters because the free API allows only 10 requests per minute.

import { useQuery } from "@tanstack/react-query";
import { apiGet } from "./client";
import type {
  Head2HeadResponse,
  Match,
  MatchesResponse,
  ScorersResponse,
  StandingsResponse,
  Team,
} from "./types";

const MINUTE = 60 * 1000;

// All matches between two dates (YYYY-MM-DD). Fetching a whole range in one
// request is far cheaper than one request per day.
export function useMatchesRange(dateFrom: string, dateTo: string) {
  return useQuery({
    queryKey: ["matches", dateFrom, dateTo],
    queryFn: () => apiGet<MatchesResponse>(`/matches?dateFrom=${dateFrom}&dateTo=${dateTo}`),
    staleTime: 1 * MINUTE, // scores change, so keep this short
  });
}

export function useMatch(id: number) {
  return useQuery({
    queryKey: ["match", id],
    queryFn: () => apiGet<Match>(`/matches/${id}`),
    staleTime: 1 * MINUTE,
    enabled: Number.isFinite(id), // don't run until we have a real id
  });
}

export function useHead2Head(matchId: number) {
  return useQuery({
    queryKey: ["head2head", matchId],
    queryFn: () => apiGet<Head2HeadResponse>(`/matches/${matchId}/head2head?limit=10`),
    staleTime: 30 * MINUTE, // past results don't change
    enabled: Number.isFinite(matchId),
  });
}

export function useStandings(code: string) {
  return useQuery({
    queryKey: ["standings", code],
    queryFn: () => apiGet<StandingsResponse>(`/competitions/${code}/standings`),
    staleTime: 10 * MINUTE,
    enabled: !!code,
  });
}

export function useCompetitionMatches(code: string) {
  return useQuery({
    queryKey: ["competitionMatches", code],
    queryFn: () => apiGet<MatchesResponse>(`/competitions/${code}/matches`),
    staleTime: 10 * MINUTE,
    enabled: !!code,
  });
}

export function useScorers(code: string) {
  return useQuery({
    queryKey: ["scorers", code],
    queryFn: () => apiGet<ScorersResponse>(`/competitions/${code}/scorers?limit=20`),
    staleTime: 30 * MINUTE,
    enabled: !!code,
  });
}

export function useTeam(id: number) {
  return useQuery({
    queryKey: ["team", id],
    queryFn: () => apiGet<Team>(`/teams/${id}`),
    staleTime: 60 * MINUTE, // team info barely changes
    enabled: Number.isFinite(id),
  });
}

// status: "FINISHED" for results, "SCHEDULED" for upcoming fixtures
export function useTeamMatches(id: number, status: "FINISHED" | "SCHEDULED") {
  return useQuery({
    queryKey: ["teamMatches", id, status],
    queryFn: () => apiGet<MatchesResponse>(`/teams/${id}/matches?status=${status}&limit=10`),
    staleTime: 10 * MINUTE,
    enabled: Number.isFinite(id),
  });
}
