import { toApiResponse } from "@/lib/api/adapters";

export const mockClient = {
  get: async <T>(handler: () => Promise<T>) => toApiResponse(await handler()),
  post: async <T>(handler: () => Promise<T>) => toApiResponse(await handler())
};
