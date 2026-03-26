import { env } from "@/config/env";

export const withMockLatency = async <T>(factory: () => T): Promise<T> => {
  await new Promise((resolve) => setTimeout(resolve, env.mockLatencyMs));

  if (env.mockErrorRate > 0 && Math.random() <= env.mockErrorRate) {
    throw new Error("Mock API error");
  }

  return factory();
};
