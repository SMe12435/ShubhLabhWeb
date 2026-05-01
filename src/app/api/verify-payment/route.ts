import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      customerDetails,
    } = body;

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return NextResponse.json({ error: "Missing payment fields" }, { status: 400 });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (expectedSignature !== razorpaySignature) {
      console.error("Payment signature mismatch", { razorpayOrderId, razorpayPaymentId });
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }

    // Log confirmed order — replace with DB write / email / webhook as needed
    console.log("✅ ORDER CONFIRMED", {
      orderId: razorpayOrderId,
      paymentId: razorpayPaymentId,
      customer: customerDetails,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      orderId: razorpayPaymentId,
    });
  } catch (err) {
    console.error("verify-payment error:", err);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
