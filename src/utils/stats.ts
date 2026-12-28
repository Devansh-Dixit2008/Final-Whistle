// Stats you DERIVE from match results. The free API has no team stats
// endpoint, so working these out yourself is exactly the kind of
// "creative use of the data" the task brief asks for.

import type { Match } from "../api/types";

export type Result = "W" | "D" | "L";

// Did `teamId` win, draw or lose this finished match?
// Returns null if the match has no final score yet.
export function resultFor(teamId: number, match: Match): Result | null {
  const { home, away } = match.score.fullTime;
  if (home === null || away === null) return null;

  const isHome = match.homeTeam.id === teamId;
  const goalsFor = isHome ? home : away;
  const goalsAgainst = isHome ? away : home;

  if (goalsFor > goalsAgainst) return "W";
  if (goalsFor < goalsAgainst) return "L";
  return "D";
}

// Last n results, most recent first, e.g. ["W", "W", "D", "L", "W"]
export function formGuide(teamId: number, finishedMatches: Match[], n = 5): Result[] {
  return [...finishedMatches]
    .sort((a, b) => b.utcDate.localeCompare(a.utcDate)) // newest first
    .map((m) => resultFor(teamId, m))
    .filter((r): r is Result => r !== null) // drop matches without a score
    .slice(0, n);
}

export type TeamStats = {
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  cleanSheets: number;
};

// TODO (you): fill this in on the Team screen day.
// Loop over finishedMatches, use resultFor() for won/drawn/lost,
// add up goals for and against (careful: depends on home or away),
// and count matches where the team conceded 0 (clean sheets).
// Ideas to add afterwards: points per game, home vs away record, biggest win.
export function computeTeamStats(teamId: number, finishedMatches: Match[]): TeamStats {
  const stats: TeamStats = {
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    cleanSheets: 0,
  };

  // your code here

  return stats;
}
