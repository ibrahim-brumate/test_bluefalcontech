import { NextRequest, NextResponse } from "next/server";
import { getDailyLoginStatus } from "@/lib/rewards/daily-login";
import { getAuthenticatedRewardUser } from "@/lib/rewards/request-user";

export async function GET(request: NextRequest) {
  const userId = getAuthenticatedRewardUser(request);
  if (!userId) {
    return NextResponse.json(
      { message: "Authentication required" },
      { status: 401 }
    );
  }

  return NextResponse.json(getDailyLoginStatus(userId));
}

export const dynamic = "force-dynamic";
