const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://creator-marketplace-platform.onrender.com"
).replace(/\/+$/, "");

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
};

export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  let response: Response;
  try {
    response = await fetch(
      `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`,
      {
        method: options.method || "GET",
        headers,
        body:
          options.body !== undefined
            ? JSON.stringify(options.body)
            : undefined,
      }
    );
  } catch {
    throw new ApiError(
      "We could not reach the server. Check your connection and try again in a minute.",
      0
    );
  }

  const contentType = response.headers.get("content-type") || "";

  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    // FastAPI sends a string for our errors and a list for validation errors.
    const detail = (data as { detail?: unknown } | null)?.detail;
    const message =
      typeof detail === "string"
        ? detail
        : response.status === 422
          ? "Please check the details you entered."
          : "Something went wrong. Please try again.";

    throw new ApiError(message, response.status);
  }

  return data as T;
}
