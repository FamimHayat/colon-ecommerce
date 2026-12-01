import type { ApiErrorPayload } from "@/types";

export class ApiClientError extends Error {
  public readonly statusCode: number;

  constructor({ message, statusCode }: ApiErrorPayload) {
    super(message);
    this.name = "ApiClientError";
    this.statusCode = statusCode;
  }
}

const DEFAULT_BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "";

function resolveUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return DEFAULT_BASE_URL ? `${DEFAULT_BASE_URL.replace(/\/$/, "")}${normalizedPath}` : normalizedPath;
}

/**
 * Typed fetch wrapper for internal API routes and external JSON endpoints.
 */
export async function apiRequest<TResponse>(
  path: string,
  init: RequestInit = {},
): Promise<TResponse> {
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(resolveUrl(path), {
    ...init,
    headers,
  });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const errorBody = (await response.json()) as { message?: string };
      if (errorBody?.message) {
        message = errorBody.message;
      }
    } catch {
      // Ignore non-JSON error payloads and fall back to status message.
    }

    throw new ApiClientError({
      message,
      statusCode: response.status,
    });
  }

  return (await response.json()) as TResponse;
}
