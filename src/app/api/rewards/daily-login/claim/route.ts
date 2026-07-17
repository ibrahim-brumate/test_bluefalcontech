import { NextRequest, NextResponse } from "next/server";
import {
  claimDailyLoginReward,
  DAILY_LOGIN_REWARD_AMOUNT,
} from "@/lib/rewards/daily-login";
import { getAuthenticatedRewardUser } from "@/lib/rewards/request-user";

export async function POST(request: NextRequest) {
  const userId = getAuthenticatedRewardUser(request);
  if (!userId) {
    return NextResponse.json(
      { success: false, message: "Authentication required" },
      { status: 401 }
    );
  }

  const status = claimDailyLoginReward(userId);
  if (!status) {
    return NextResponse.json(
      { success: false, message: "Today's reward has already been claimed" },
      { status: 409 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Reward claimed successfully",
    rewardAmount: DAILY_LOGIN_REWARD_AMOUNT,
  });
}

export const dynamic = "force-dynamic";
