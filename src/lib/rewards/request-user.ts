import type { NextRequest } from "next/server";

/**
 * Adapter for the assessment's mock wallet authentication.
 * A production backend should validate a signed JWT and derive the user id from it.
 */
export function getAuthenticatedRewardUser(request: NextRequest): string | null {
  const authorization = request.headers.get("authorization");
  const userId = request.headers.get("x-user-id")?.trim();

  if (authorization !== "Bearer demo-access-token" || !userId) return null;
  return userId;
}
