export const DAILY_LOGIN_REWARD_AMOUNT = 50;

export type DailyLoginStatus = {
  eligible: boolean;
  lastClaimDate: string | null;
  rewardAmount: number;
};

type DailyLoginClaimStore = Map<string, string>;

const globalWithRewardStore = globalThis as typeof globalThis & {
  dailyLoginClaims?: DailyLoginClaimStore;
};

// Demo persistence shared by all route-handler instances in this Node process.
// The repository boundary makes this easy to replace with a database later.
const claims =
  globalWithRewardStore.dailyLoginClaims ??
  (globalWithRewardStore.dailyLoginClaims = new Map<string, string>());

export function currentUtcDate(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function getDailyLoginStatus(
  userId: string,
  today = currentUtcDate()
): DailyLoginStatus {
  const lastClaimDate = claims.get(userId) ?? null;

  return {
    eligible: lastClaimDate !== today,
    lastClaimDate,
    rewardAmount: DAILY_LOGIN_REWARD_AMOUNT,
  };
}

export function claimDailyLoginReward(
  userId: string,
  today = currentUtcDate()
): DailyLoginStatus | null {
  if (claims.get(userId) === today) return null;

  claims.set(userId, today);
  return getDailyLoginStatus(userId, today);
}
