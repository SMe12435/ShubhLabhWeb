import { NextRequest, NextResponse } from "next/server";
import { COUPONS } from "@/lib/coupons";

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();

    if (!code || typeof code !== "string") {
      return NextResponse.json({ valid: false, error: "No code provided" }, { status: 400 });
    }

    const coupon = COUPONS[code.trim().toUpperCase()];

    if (!coupon) {
      return NextResponse.json({ valid: false, error: "Invalid coupon code" });
    }

    return NextResponse.json({
      valid: true,
      discountAmount: coupon.discount,
      label: coupon.label,
    });
  } catch {
    return NextResponse.json({ valid: false, error: "Server error" }, { status: 500 });
  }
}
