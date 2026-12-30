export type Role =
  | "ADMIN"
  | "OPERATOR"
  | "VERIFIER"
  | "OWNER";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
};

export const roleHome: Record<Role, string> = {
  ADMIN: "/admin",
  OPERATOR: "/operator",
  VERIFIER: "/verifier",
  OWNER: "/owner",
};

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:4000";

export async function api<T>(
  path: string,
  options: RequestInit = {},
  responseType: "json" | "text" = "json",
): Promise<T> {
  const headers = new Headers(options.headers);

  if (
    options.body &&
    typeof options.body === "string"
  ) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(API_URL + path, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    if (
    response.status === 401 &&
    typeof window !== "undefined" &&
    path !== "/auth/login" &&
    path !== "/auth/register" &&
    window.location.pathname !== "/login"
  ) {
    window.location.replace("/login");
  }
    const data = await response.json().catch(() => null);

    const message = Array.isArray(data?.message)
      ? data.message.join(", ")
      : data?.message || "Request failed";

    throw new ApiError(response.status, message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return responseType === "text" ? ((await response.text()) as T) : response.json();
}