export interface Coupon {
  discount: number;
  label: string;
}

export const COUPONS: Record<string, Coupon> = {
  LAUNCH50: { discount: 2000, label: "Launch offer — ₹2,000 off" },
  FRIEND500: { discount: 500, label: "Friend referral — ₹500 off" },
};

export const UNIT_PRICE = 9999;

export function computeAmount(quantity: number, couponCode?: string): {
  subtotal: number;
  discount: number;
  total: number;
  coupon: Coupon | null;
} {
  const subtotal = UNIT_PRICE * quantity;
  const coupon = couponCode ? (COUPONS[couponCode.toUpperCase()] ?? null) : null;
  const discount = coupon ? coupon.discount : 0;
  const total = Math.max(subtotal - discount, 0);
  return { subtotal, discount, total, coupon };
}
