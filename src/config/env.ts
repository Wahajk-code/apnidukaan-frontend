export const env = {
  appName: "ApniDukaan",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333/api",
  mockLatencyMs: 280,
  mockErrorRate: 0
} as const;
