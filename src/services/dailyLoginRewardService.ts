import type { DailyLoginStatus } from "@/lib/rewards/daily-login";

type RewardSession = {
  token: string;
  userId: string;
};

export type DailyLoginClaimResponse = {
  success: boolean;
  message: string;
  rewardAmount?: number;
};

function headers(session: RewardSession) {
  return {
    Authorization: `Bearer ${session.token}`,
    "x-user-id": session.userId,
  };
}

async function responseBody<T>(response: Response): Promise<T> {
  const body = (await response.json()) as T & { message?: string };
  if (!response.ok) {
    throw new Error(body.message || "Daily reward request failed");
  }
  return body;
}

export async function fetchDailyLoginStatus(session: RewardSession) {
  const response = await fetch("/api/rewards/daily-login", {
    headers: headers(session),
    cache: "no-store",
  });
  return responseBody<DailyLoginStatus>(response);
}

export async function claimDailyLogin(session: RewardSession) {
  const response = await fetch("/api/rewards/daily-login/claim", {
    method: "POST",
    headers: headers(session),
  });
  return responseBody<DailyLoginClaimResponse>(response);
}
