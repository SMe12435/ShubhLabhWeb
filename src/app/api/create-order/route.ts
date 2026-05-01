import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { computeAmount } from "@/lib/coupons";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { quantity, coupon, name, phone, pincode, address, city, state } = body;

    if (!quantity || quantity < 1 || quantity > 5) {
      return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
    }
    if (!name || !phone || !pincode || !address || !city || !state) {
      return NextResponse.json({ error: "All address fields are required" }, { status: 400 });
    }

    const { total, discount, subtotal, coupon: appliedCoupon } = computeAmount(quantity, coupon);

    const razorpayOrder = await razorpay.orders.create({
      amount: total * 100, // paise
      currency: "INR",
      notes: {
        name,
        phone,
        pincode,
        address,
        city,
        state,
        quantity: String(quantity),
        coupon: coupon ?? "",
        subtotal: String(subtotal),
        discount: String(discount),
      },
    });

    return NextResponse.json({
      razorpayOrderId: razorpayOrder.id,
      amount: total * 100,
      currency: "INR",
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      couponLabel: appliedCoupon?.label ?? null,
    });
  } catch (err) {
    console.error("create-order error:", err);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
