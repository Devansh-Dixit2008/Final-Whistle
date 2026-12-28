// Helpers about matches that several screens need.

import type { Match, MatchStatus } from "../api/types";

export function isLive(status: MatchStatus): boolean {
  return status === "IN_PLAY" || status === "PAUSED";
}

export function isFinished(status: MatchStatus): boolean {
  return status === "FINISHED" || status === "AWARDED";
}

// Short label for matches that have no normal score or time to show
export function statusShortLabel(status: MatchStatus): string | null {
  switch (status) {
    case "PAUSED":
      return "HT";
    case "POSTPONED":
      return "PPD";
    case "CANCELLED":
      return "CAN";
    case "SUSPENDED":
      return "SUS";
    default:
      return null;
  }
}

// One group = one competition and its matches.
// The shape { title, data } is exactly what React Native's SectionList expects.
export type CompetitionSection = {
  title: string;
  code: string;
  emblem: string;
  area: string;
  data: Match[];
};

export function groupByCompetition(matches: Match[]): CompetitionSection[] {
  // Record = an object used as a map: competition code -> its section
  const groups: Record<string, CompetitionSection> = {};

  for (const match of matches) {
    const c = match.competition;
    if (!groups[c.code]) {
      groups[c.code] = {
        title: c.name,
        code: c.code,
        emblem: c.emblem,
        area: match.area.name,
        data: [],
      };
    }
    groups[c.code].data.push(match);
  }

  // Sort competitions by name, and matches inside each by kick-off time
  return Object.values(groups)
    .sort((a, b) => a.title.localeCompare(b.title))
    .map((section) => ({
      ...section,
      data: [...section.data].sort((a, b) => a.utcDate.localeCompare(b.utcDate)),
    }));
}
