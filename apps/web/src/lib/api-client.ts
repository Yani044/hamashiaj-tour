import type { ApiResult } from "@hamashiaj/shared-types";

export class ApiClientError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

function baseUrl() {
  if (typeof window === "undefined") {
    return `${process.env.API_ORIGIN ?? "http://localhost:4000"}/api`;
  }
  return "/api";
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  searchParams?: Record<string, string | number | boolean | string[] | undefined>;
}

function buildQuery(searchParams?: RequestOptions["searchParams"]) {
  if (!searchParams) return "";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (value === undefined || value === "") continue;
    if (Array.isArray(value)) {
      value.forEach((item) => params.append(key, item));
    } else {
      params.set(key, String(value));
    }
  }
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, searchParams, headers, ...rest } = options;

  const response = await fetch(`${baseUrl()}${path}${buildQuery(searchParams)}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    credentials: "include",
  });

  const json = (await response.json()) as ApiResult<T>;

  if (!json.success) {
    throw new ApiClientError(json.error.message, json.error.code, response.status);
  }

  return json.data;
}
