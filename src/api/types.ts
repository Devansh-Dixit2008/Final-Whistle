// TypeScript types for the football-data.org v4 responses we use.
// They describe the shape of the JSON, so VS Code can autocomplete fields
// and warn you when you use one that doesn't exist.
// Only the fields this app needs are listed; the API sends more.

export type MatchStatus =
  | "SCHEDULED"
  | "TIMED" // scheduled, kick-off time confirmed
  | "IN_PLAY"
  | "PAUSED" // half-time
  | "FINISHED"
  | "SUSPENDED"
  | "POSTPONED"
  | "CANCELLED"
  | "AWARDED";

export type Area = {
  id: number;
  name: string;
  code: string;
  flag: string | null;
};

// A team as it appears inside a match or a table row.
export type TeamRef = {
  id: number;
  name: string;
  shortName: string;
  tla: string; // three-letter abbreviation, e.g. "ARS"
  crest: string; // image URL (often an .svg)
};

export type CompetitionRef = {
  id: number;
  name: string;
  code: string;
  type: string; // "LEAGUE" or "CUP"
  emblem: string;
};

export type Score = {
  winner: "HOME_TEAM" | "AWAY_TEAM" | "DRAW" | null;
  duration: string; // "REGULAR", "EXTRA_TIME", "PENALTY_SHOOTOUT"
  fullTime: { home: number | null; away: number | null };
  halfTime: { home: number | null; away: number | null };
};

export type Match = {
  id: number;
  utcDate: string; // ISO date string in UTC, e.g. "2026-12-26T15:00:00Z"
  status: MatchStatus;
  matchday: number | null;
  stage: string;
  venue?: string | null;
  area: Area;
  competition: CompetitionRef;
  homeTeam: TeamRef;
  awayTeam: TeamRef;
  score: Score;
};

export type MatchesResponse = {
  matches: Match[];
};

export type Head2HeadTeam = {
  id: number;
  name: string;
  wins: number;
  draws: number;
  losses: number;
};

export type Head2HeadResponse = {
  aggregates: {
    numberOfMatches: number;
    totalGoals: number;
    homeTeam: Head2HeadTeam;
    awayTeam: Head2HeadTeam;
  };
  matches: Match[];
};

export type StandingRow = {
  position: number;
  team: TeamRef;
  playedGames: number;
  form: string | null; // e.g. "W,W,D,L,W" (not always provided)
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
};

export type StandingsResponse = {
  competition: CompetitionRef;
  area: Area;
  standings: {
    stage: string;
    type: "TOTAL" | "HOME" | "AWAY";
    group: string | null; // e.g. "GROUP_A" in cups
    table: StandingRow[];
  }[];
};

export type Team = TeamRef & {
  area: Area;
  founded?: number | null;
  venue?: string | null;
  clubColors?: string;
  website?: string;
  coach?: { name: string } | null;
  runningCompetitions: CompetitionRef[];
};

export type Scorer = {
  player: { id: number; name: string; nationality: string };
  team: TeamRef;
  playedMatches: number;
  goals: number;
  assists: number | null;
  penalties: number | null;
};

export type ScorersResponse = {
  scorers: Scorer[];
};
