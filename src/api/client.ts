// The ONLY place in the app that talks to football-data.org.
// Every request goes through apiGet(), so the base URL, the API key header
// and error handling are written once.

const BASE_URL = "https://api.football-data.org/v4";

// Read from the .env file. Expo only exposes variables that start with
// EXPO_PUBLIC_ to your app code.
const API_KEY = process.env.EXPO_PUBLIC_FOOTBALL_API_KEY;

// A custom error that remembers the HTTP status code (e.g. 429, 403),
// so screens and TanStack Query can react differently to each.
export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// Generic function: <T> is the type of the JSON we expect back.
// Example: apiGet<MatchesResponse>("/matches")
export async function apiGet<T>(path: string): Promise<T> {
  if (!API_KEY) {
    throw new ApiError(0, "Missing API key. Add EXPO_PUBLIC_FOOTBALL_API_KEY to your .env file.");
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "X-Auth-Token": API_KEY },
  });

  if (res.status === 429) {
    throw new ApiError(429, "Too many requests (limit is 10 per minute). Try again in a minute.");
  }
  if (res.status === 403) {
    throw new ApiError(403, "This data isn't available on the free tier.");
  }
  if (!res.ok) {
    throw new ApiError(res.status, `Request failed (${res.status}).`);
  }

  return (await res.json()) as T;
}
