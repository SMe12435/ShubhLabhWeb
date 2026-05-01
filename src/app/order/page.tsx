"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { Minus, Plus, Check, ChevronRight, Shield, Truck, RotateCcw, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UNIT_PRICE } from "@/lib/coupons";

/* ─── Razorpay window type ─── */
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

interface FormData {
  name: string;
  phone: string;
  pincode: string;
  address: string;
  city: string;
  state: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  pincode?: string;
  address?: string;
  city?: string;
  state?: string;
}

function validate(data: FormData, t: { required: string; phoneInvalid: string; pincodeInvalid: string }): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = t.required;
  if (!data.phone.trim() || !/^\d{10}$/.test(data.phone.replace(/\s/g, ""))) errors.phone = t.phoneInvalid;
  if (!data.pincode.trim() || !/^\d{6}$/.test(data.pincode)) errors.pincode = t.pincodeInvalid;
  if (!data.address.trim()) errors.address = t.required;
  if (!data.city.trim()) errors.city = t.required;
  if (!data.state.trim()) errors.state = t.required;
  return errors;
}

/* ─── Reusable field ─── */
function Field({
  label, value, onChange, placeholder, error, type = "text", required = true,
}: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; error?: string; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-bold text-ink mb-1.5">
        {label}{required && <span className="text-vermillion ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl border text-base text-ink placeholder-text-light bg-white outline-none transition-all duration-150 ${error ? "border-vermillion focus:border-vermillion ring-1 ring-vermillion/30" : "border-cream-border focus:border-saffron focus:ring-1 focus:ring-saffron/30"}`}
      />
      {error && (
        <p className="mt-1 text-xs text-vermillion flex items-center gap-1">
          <AlertCircle size={11} />{error}
        </p>
      )}
    </div>
  );
}

/* ─── Section heading ─── */
function SectionHeading({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-saffron-dark to-saffron text-white text-sm font-extrabold flex items-center justify-center shrink-0">
        {num}
      </div>
      <h2 className="text-base sm:text-lg font-extrabold text-ink">{label}</h2>
    </div>
  );
}

export default function OrderPage() {
  const router = useRouter();
  const { t, language } = useLanguage();
  const o = t.order;

  const [quantity, setQuantity] = useState(1);
  const [form, setForm] = useState<FormData>({ name: "", phone: "", pincode: "", address: "", city: "", state: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [couponCode, setCouponCode] = useState("");
  const [couponState, setCouponState] = useState<"idle" | "loading" | "valid" | "invalid">("idle");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponLabel, setCouponLabel] = useState("");
  const [paying, setPaying] = useState(false);
  const [globalError, setGlobalError] = useState("");

  const subtotal = UNIT_PRICE * quantity;
  const total = Math.max(subtotal - couponDiscount, 0);

  const setField = (key: keyof FormData) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponState("loading");
    try {
      const res = await fetch("/api/validate-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode }),
      });
      const data = await res.json();
      if (data.valid) {
        setCouponState("valid");
        setCouponDiscount(data.discountAmount);
        setCouponLabel(data.label);
      } else {
        setCouponState("invalid");
        setCouponDiscount(0);
        setCouponLabel("");
      }
    } catch {
      setCouponState("invalid");
    }
  };

  const pay = useCallback(async () => {
    setGlobalError("");
    const validationErrors = validate(form, o);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      document.getElementById("delivery-section")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setPaying(true);
    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quantity,
          coupon: couponState === "valid" ? couponCode : undefined,
          ...form,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "create-order failed");

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        order_id: data.razorpayOrderId,
        name: "Shubh Labh",
        description: `Shubh Labh Device × ${quantity}`,
        image: "/images/device-on-phone.png",
        prefill: { name: form.name, contact: form.phone },
        notes: {
          customer_name: form.name,
          whatsapp: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          quantity: String(quantity),
          subtotal: `₹${subtotal.toLocaleString("en-IN")}`,
          coupon_code: couponState === "valid" ? couponCode : "none",
          coupon_discount: couponDiscount > 0 ? `₹${couponDiscount.toLocaleString("en-IN")}` : "none",
          total_paid: `₹${total.toLocaleString("en-IN")}`,
        },
        theme: { color: "#D97706" },
        modal: { ondismiss: () => setPaying(false) },
        handler: async (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => {
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                customerDetails: { ...form, quantity },
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              router.push(`/order/success?orderId=${verifyData.orderId}&name=${encodeURIComponent(form.name)}&phone=${encodeURIComponent(form.phone)}`);
            } else {
              setGlobalError(o.errorPayment);
              setPaying(false);
            }
          } catch {
            setGlobalError(o.errorPayment);
            setPaying(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", () => {
        setGlobalError(o.errorPayment);
        setPaying(false);
      });
      rzp.open();
    } catch {
      setGlobalError(o.errorGeneric);
      setPaying(false);
    }
  }, [form, quantity, couponCode, couponState, o, router]);

  /* ─── Order Summary Card ─── */
  const OrderSummary = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`rounded-2xl border border-cream-border bg-white p-5 sm:p-6 ${mobile ? "" : "sticky top-24"}`}>
      <p className="text-sm font-extrabold text-ink mb-4">{o.summaryTitle}</p>

      {/* Product thumbnail */}
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-cream-border">
        <div className="relative w-16 h-20 rounded-xl overflow-hidden border border-cream-border shrink-0 bg-cream">
          <Image src="/images/device-on-phone.png" alt="Shubh Labh" fill sizes="64px" className="object-cover" />
        </div>
        <div>
          <p className="text-sm font-extrabold text-ink">{o.unitPrice}</p>
          <p className="text-xs text-text-muted mt-0.5">× {quantity}</p>
          <p className="text-sm font-bold text-saffron-dark mt-1">₹{subtotal.toLocaleString("en-IN")}</p>
        </div>
      </div>

      {/* Price breakdown */}
      <div className="space-y-2 text-sm mb-4">
        <div className="flex justify-between text-text-muted">
          <span>{o.subtotal}</span>
          <span>₹{subtotal.toLocaleString("en-IN")}</span>
        </div>
        {couponDiscount > 0 && (
          <div className="flex justify-between text-green-700 font-semibold">
            <span>{o.discount}</span>
            <span>−₹{couponDiscount.toLocaleString("en-IN")}</span>
          </div>
        )}
        <div className="flex justify-between text-xs text-green-700 font-semibold">
          <span className="flex items-center gap-1"><Truck size={12} />{o.freeShipping}</span>
          <span>₹0</span>
        </div>
        <div className="flex justify-between font-extrabold text-ink text-base pt-2 border-t border-cream-border">
          <span>{o.total}</span>
          <span>₹{total.toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Pay button — desktop */}
      {!mobile && (
        <>
          <button
            onClick={pay}
            disabled={paying}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-full font-extrabold text-base text-ink transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed min-h-[52px]"
            style={{ background: "linear-gradient(135deg, #D4AF37, #F0C954, #D4AF37)", boxShadow: "0 8px 24px rgba(184,134,11,0.25)" }}
          >
            {paying ? o.payBtnLoading : `${o.payBtn} ₹${total.toLocaleString("en-IN")} →`}
          </button>
          <p className="text-center text-[10px] text-text-muted mt-3 flex items-center justify-center gap-1">
            <Shield size={10} />{o.secure}
          </p>
        </>
      )}

      {/* Guarantees */}
      <div className="mt-4 space-y-1.5">
        {[
          { icon: Truck, label: language === "en" ? "Free shipping India-wide" : "पूरे भारत में मुफ्त" },
          { icon: RotateCcw, label: language === "en" ? "7-day easy returns" : "7 दिन में वापसी" },
          { icon: Shield, label: language === "en" ? "1-year warranty" : "1 साल की warranty" },
        ].map(({ icon: Icon, label }) => (
          <p key={label} className="text-[11px] text-text-muted flex items-center gap-1.5">
            <Icon size={11} className="text-saffron shrink-0" />{label}
          </p>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #FDFAF0 60%, #FFF8DC 100%)" }}>
        {/* Top border motif */}
        <div className="h-1 border-motif" />

        {/* Navbar strip */}
        <div className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-cream-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-br from-saffron to-saffron-dark rounded-lg flex items-center justify-center">
                <span className="text-white text-base">🪔</span>
              </div>
              <div className="leading-none">
                <p className="font-extrabold text-sm text-ink">Shubh Labh</p>
                <p className="text-[9px] text-saffron font-bold">शुभ लाभ</p>
              </div>
            </Link>
            <Link href="/" className="text-sm text-text-muted hover:text-saffron-dark font-medium transition-colors">
              {o.back}
            </Link>
          </div>
        </div>

        {/* Page heading */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink">{o.title}</h1>
          <p className="text-text-muted mt-1 text-sm sm:text-base">{o.subtitle}</p>
        </div>

        {/* Body */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-28 sm:pb-16">
          <div className="grid lg:grid-cols-[1fr_380px] gap-6 lg:gap-10 items-start">

            {/* ── LEFT: Form ── */}
            <div className="space-y-6">

              {/* Step 1: Quantity */}
              <div className="bg-white rounded-2xl border border-cream-border p-5 sm:p-6">
                <SectionHeading num="1" label={o.step1} />
                <p className="text-xs text-text-muted mb-4">{o.step1Sub}</p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="w-11 h-11 rounded-full border-2 border-saffron-border bg-saffron-surface flex items-center justify-center text-saffron-dark hover:bg-saffron/15 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <div className="text-center min-w-[48px]">
                    <p className="text-2xl font-extrabold text-ink">{quantity}</p>
                  </div>
                  <button
                    onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                    disabled={quantity >= 5}
                    className="w-11 h-11 rounded-full border-2 border-saffron-border bg-saffron-surface flex items-center justify-center text-saffron-dark hover:bg-saffron/15 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                  <div className="ml-2">
                    <p className="text-base font-extrabold text-saffron-dark">₹{subtotal.toLocaleString("en-IN")}</p>
                    <p className="text-xs text-text-muted">₹{UNIT_PRICE.toLocaleString("en-IN")} × {quantity}</p>
                  </div>
                </div>
              </div>

              {/* Step 2: Delivery */}
              <div id="delivery-section" className="bg-white rounded-2xl border border-cream-border p-5 sm:p-6">
                <SectionHeading num="2" label={o.step2} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label={o.name} value={form.name} onChange={setField("name")} placeholder={o.namePlaceholder} error={errors.name} />
                  <Field label={o.phone} value={form.phone} onChange={setField("phone")} placeholder={o.phonePlaceholder} error={errors.phone} type="tel" />
                  <div className="sm:col-span-2">
                    <Field label={o.address} value={form.address} onChange={setField("address")} placeholder={o.addressPlaceholder} error={errors.address} />
                  </div>
                  <Field label={o.city} value={form.city} onChange={setField("city")} placeholder={o.cityPlaceholder} error={errors.city} />
                  <Field label={o.pincode} value={form.pincode} onChange={setField("pincode")} placeholder={o.pincodePlaceholder} error={errors.pincode} type="text" />
                  <div className="sm:col-span-2">
                    <Field label={o.state} value={form.state} onChange={setField("state")} placeholder={o.statePlaceholder} error={errors.state} />
                  </div>
                </div>
              </div>

              {/* Step 3: Coupon */}
              <div className="bg-white rounded-2xl border border-cream-border p-5 sm:p-6">
                <SectionHeading num="3" label={o.step3} />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => { setCouponCode(e.target.value.toUpperCase()); setCouponState("idle"); setCouponDiscount(0); }}
                    placeholder={o.couponPlaceholder}
                    className="flex-1 px-4 py-3 rounded-xl border border-cream-border text-base text-ink placeholder-text-light bg-white outline-none focus:border-saffron focus:ring-1 focus:ring-saffron/30 transition-all font-mono tracking-widest uppercase"
                  />
                  <button
                    onClick={applyCoupon}
                    disabled={couponState === "loading" || !couponCode.trim()}
                    className="px-5 py-3 rounded-xl bg-ink text-white text-sm font-bold transition-all hover:bg-ink/80 disabled:opacity-50 disabled:cursor-not-allowed min-w-[80px]"
                  >
                    {couponState === "loading" ? "..." : o.couponApply}
                  </button>
                </div>
                {couponState === "valid" && (
                  <p className="mt-2 text-sm text-green-700 font-semibold flex items-center gap-1.5">
                    <Check size={14} className="text-green-600" />{couponLabel}
                  </p>
                )}
                {couponState === "invalid" && (
                  <p className="mt-2 text-sm text-vermillion flex items-center gap-1.5">
                    <AlertCircle size={14} />{o.couponInvalid}
                  </p>
                )}
              </div>

              {/* Mobile: order summary */}
              <div className="lg:hidden">
                <OrderSummary mobile />
              </div>

              {/* Global error */}
              {globalError && (
                <div className="bg-vermillion-surface border border-vermillion/30 rounded-xl px-4 py-3 flex items-center gap-2 text-sm text-vermillion font-semibold">
                  <AlertCircle size={16} className="shrink-0" />{globalError}
                </div>
              )}
            </div>

            {/* ── RIGHT: Sticky summary (desktop) ── */}
            <div className="hidden lg:block">
              <OrderSummary />
            </div>
          </div>
        </div>

        {/* Mobile sticky pay button */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-cream/97 backdrop-blur-md border-t border-cream-border px-4 py-3 safe-area-bottom">
          <button
            onClick={pay}
            disabled={paying}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-full font-extrabold text-base text-ink transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed min-h-[52px]"
            style={{ background: "linear-gradient(135deg, #D4AF37, #F0C954, #D4AF37)", boxShadow: "0 8px 24px rgba(184,134,11,0.25)" }}
          >
            {paying ? o.payBtnLoading : (
              <>
                {o.payBtn} ₹{total.toLocaleString("en-IN")}
                <ChevronRight size={18} className="shrink-0" />
              </>
            )}
          </button>
          <p className="text-center text-[10px] text-text-muted mt-1.5 flex items-center justify-center gap-1">
            <Shield size={10} />{o.secure}
          </p>
        </div>
      </div>
    </>
  );
}
