// The 12 competitions available on football-data.org's free tier.
// `code` is what the API expects in URLs, e.g. /competitions/PL/standings

export type CompetitionInfo = {
  code: string;
  name: string;
  area: string;
};

export const COMPETITIONS: CompetitionInfo[] = [
  { code: "PL", name: "Premier League", area: "England" },
  { code: "PD", name: "LaLiga", area: "Spain" },
  { code: "BL1", name: "Bundesliga", area: "Germany" },
  { code: "SA", name: "Serie A", area: "Italy" },
  { code: "FL1", name: "Ligue 1", area: "France" },
  { code: "CL", name: "Champions League", area: "Europe" },
  { code: "DED", name: "Eredivisie", area: "Netherlands" },
  { code: "PPL", name: "Primeira Liga", area: "Portugal" },
  { code: "ELC", name: "Championship", area: "England" },
  { code: "BSA", name: "Brasileirão", area: "Brazil" },
  { code: "WC", name: "World Cup", area: "World" },
  { code: "EC", name: "European Championship", area: "Europe" },
];
