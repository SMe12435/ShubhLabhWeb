"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Share2, Package, Clock, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

function SuccessContent() {
  const { t, language } = useLanguage();
  const o = t.order;
  const params = useSearchParams();
  const orderId = params.get("orderId") ?? "—";
  const name = params.get("name") ?? "";
  const phone = params.get("phone") ?? "";

  const shareText = encodeURIComponent(`${o.shareMsg}\nhttps://shubhlabh.in`);
  const whatsappShare = `https://wa.me/?text=${shareText}`;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16" style={{ background: "linear-gradient(160deg, #FDFAF0 60%, #FFF8DC 100%)" }}>
      <div className="h-1 border-motif fixed top-0 left-0 right-0 z-50" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg"
      >
        {/* Main card */}
        <div className="bg-white rounded-3xl border border-cream-border shadow-2xl shadow-ink/10 overflow-hidden">
          {/* Top stripe */}
          <div className="h-1.5 border-motif" />

          {/* Success hero */}
          <div className="px-6 sm:px-8 py-10 text-center">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-5"
            >
              <div className="relative">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle size={40} className="text-green-600" strokeWidth={2} />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="absolute -top-1 -right-1 w-8 h-8 bg-gradient-to-br from-saffron to-saffron-dark rounded-full flex items-center justify-center text-base shadow-lg"
                >
                  🪔
                </motion.div>
              </div>
            </motion.div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink mb-1">{o.successTitle}</h1>
            <p className="text-saffron-dark font-bold tracking-wide text-sm mb-6">{o.successSub}</p>

            {name && (
              <p className="text-text-muted text-base mb-1">
                <span className="font-bold text-ink">{name}</span>,{" "}
                {o.successMsg}{" "}
                <span className="font-bold text-ink">{phone}</span>{" "}
                {o.successMsg2}
              </p>
            )}
            {!name && (
              <p className="text-text-muted text-base mb-1">
                {o.successMsg2}
              </p>
            )}
          </div>

          {/* Info strip */}
          <div className="mx-6 sm:mx-8 mb-6 rounded-2xl bg-cream border border-cream-border divide-y divide-cream-border overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-8 h-8 bg-saffron-surface border border-saffron-border rounded-lg flex items-center justify-center shrink-0">
                <Package size={15} className="text-saffron-dark" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-text-muted uppercase tracking-wide">{o.orderId}</p>
                <p className="text-sm font-mono font-bold text-ink">{orderId}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-8 h-8 bg-saffron-surface border border-saffron-border rounded-lg flex items-center justify-center shrink-0">
                <Clock size={15} className="text-saffron-dark" />
              </div>
              <p className="text-sm text-text-muted">{o.delivery}</p>
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                <MessageCircle size={15} className="text-green-700" />
              </div>
              <p className="text-sm text-text-muted">
                {language === "en"
                  ? "We'll WhatsApp your tracking details within 24 hours"
                  : "24 घंटे में WhatsApp पर tracking details भेजेंगे"}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="px-6 sm:px-8 pb-8 space-y-3">
            <a
              href={whatsappShare}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-full font-bold text-base text-white bg-green-600 hover:bg-green-700 transition-colors duration-200 min-h-[52px]"
            >
              <Share2 size={18} />
              {o.share}
            </a>
            <Link
              href="/"
              className="w-full flex items-center justify-center px-6 py-4 rounded-full font-bold text-base text-saffron-dark border-2 border-saffron hover:bg-saffron-surface transition-colors duration-200 min-h-[52px]"
            >
              {o.backHome}
            </Link>
          </div>

          <div className="h-1.5 border-motif" />
        </div>

        {/* Trust note */}
        <p className="text-center text-xs text-text-muted mt-5">
          {language === "en"
            ? "Questions? WhatsApp us at +91 80-XXXX-XXXX"
            : "कोई सवाल? +91 80-XXXX-XXXX पर WhatsApp करें"}
        </p>
      </motion.div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#FDFAF0" }}>
        <div className="w-12 h-12 border-4 border-saffron/30 border-t-saffron rounded-full animate-spin" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
