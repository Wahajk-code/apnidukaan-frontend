import type { ApiResponse } from "@/domain/common/types";

export const toApiResponse = <T>(data: T): ApiResponse<T> => ({ data });
