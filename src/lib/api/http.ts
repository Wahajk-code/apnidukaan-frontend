import { env } from "@/config/env";
import { ApiClientError, type ApiErrorShape } from "@/lib/api/http-error";
import { tokenStore } from "@/lib/api/token-store";

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  skipAuthRetry?: boolean;
}

// Deduped across concurrent 401s so we don't fire multiple refresh requests.
let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  refreshPromise ??= (async () => {
    try {
      const res = await fetch(`${env.apiUrl}/auth/refresh`, {
        method: "POST",
        credentials: "include"
      });
      if (!res.ok) {
        tokenStore.set(null);
        return null;
      }
      const data = (await res.json()) as { accessToken: string };
      tokenStore.set(data.accessToken);
      return data.accessToken;
    } catch {
      tokenStore.set(null);
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, skipAuthRetry = false } = options;

  const doFetch = async (): Promise<Response> => {
    const token = tokenStore.get();
    const headers: Record<string, string> = {};
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
    }
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return fetch(`${env.apiUrl}${path}`, {
      method,
      headers,
      credentials: "include",
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  };

  let res = await doFetch();

  if (res.status === 401 && !skipAuthRetry && path !== "/auth/refresh") {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      res = await doFetch();
    }
  }

  if (!res.ok) {
    let shape: ApiErrorShape;
    try {
      shape = (await res.json()) as ApiErrorShape;
    } catch {
      shape = { statusCode: res.status, code: "UNKNOWN_ERROR", message: res.statusText };
    }
    throw new ApiClientError(shape);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}
