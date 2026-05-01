"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mic, WifiOff, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

export default function Hero() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section
      className="relative flex items-center overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-16 min-h-[100dvh]"
      style={{ background: "linear-gradient(160deg, #FDFAF0 60%, #FFF8DC 100%)" }}
    >
      {/* Subtle bg glow */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-saffron/6 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-1 border-motif" />

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Copy ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-saffron-surface border border-saffron-border mb-6 sm:mb-8">
              <span className="text-saffron text-sm sm:text-base">{h.badgeEmoji}</span>
              <span className="text-xs sm:text-sm text-saffron-dark font-bold">{h.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="text-[1.9rem] xs:text-[2.15rem] sm:text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold text-ink leading-[1.12] tracking-tight">
              {h.h1a}
              <br />{h.h1b}
              <span className="text-saffron mt-1 block">
                {h.h1c}
                <br />{h.h1d}
              </span>
            </h1>

            <p className="mt-5 sm:mt-6 text-base sm:text-lg text-text-muted leading-relaxed max-w-lg">{h.body1}</p>
            <p className="mt-2 sm:mt-3 text-base sm:text-lg text-ink font-semibold max-w-lg leading-relaxed">{h.body2}</p>

            {/* CTAs */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="/order"
                className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-4 rounded-full font-extrabold text-base sm:text-lg text-ink cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 min-h-[52px]"
                style={{ background: "linear-gradient(135deg, #D4AF37, #F0C954, #D4AF37)", boxShadow: "0 8px 28px rgba(184,134,11,0.28)" }}
              >
                {h.ctaOrder}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-6 sm:px-8 py-4 rounded-full bg-transparent text-saffron-dark border-2 border-saffron hover:bg-saffron-surface font-bold text-base sm:text-lg transition-all duration-200 cursor-pointer min-h-[52px]"
              >
                {h.ctaHow}
              </a>
            </div>

            {/* Trust chips */}
            <div className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              {[
                { icon: Phone, text: h.chip1 },
                { icon: Mic, text: h.chip2 },
                { icon: WifiOff, text: h.chip3 },
              ].map(({ icon: Icon, text }) => (
                <span key={text} className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-text-muted font-medium">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-saffron-surface border border-saffron-border flex items-center justify-center shrink-0">
                    <Icon size={12} className="text-saffron" />
                  </span>
                  {text}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-cream-border grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-8">
              {[
                { value: h.stat1Val, label: h.stat1Label },
                { value: h.stat2Val, label: h.stat2Label },
                { value: h.stat3Val, label: h.stat3Label },
              ].map((s) => (
                <div key={s.label} className="min-w-0">
                  <p className="text-lg sm:text-2xl font-extrabold text-saffron-dark truncate">{s.value}</p>
                  <p className="text-[10px] sm:text-xs text-text-muted font-semibold mt-0.5 uppercase tracking-wide leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Real product photo (desktop only) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:flex justify-end items-center"
          >
            <div className="relative w-full max-w-[520px]">
              {/* Warm glow behind image */}
              <div className="absolute inset-0 bg-saffron/10 rounded-3xl blur-3xl scale-105 pointer-events-none" />

              {/* Main hero image — kirana owner using device */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-ink/20 border border-cream-border/60">
                <Image
                  src="/images/hero-kirana.png"
                  alt="Indian businessman using Shubh Labh while on a call at his store"
                  width={520}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
                {/* Overlay badge — device detail */}
                <div className="absolute bottom-5 right-5">
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-xl border border-cream-border flex items-center gap-3">
                    <div className="relative w-14 h-16 rounded-xl overflow-hidden shrink-0 border border-cream-border shadow-sm">
                      <Image
                  src="/images/device-on-phone.png"
                  alt="Shubh Labh device"
                  fill
                  sizes="56px"
                  className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold text-ink leading-tight">Shubh Labh</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-[10px] text-green-700 font-bold">Recording</span>
                      </div>
                      <p className="text-[9px] text-text-muted mt-0.5">Mode: MagSafe Active</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating app preview — top left */}
              <motion.div
                initial={{ opacity: 0, x: -16, y: 8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="absolute -left-10 top-8 w-[160px] rounded-2xl overflow-hidden shadow-xl border border-cream-border bg-white"
              >
                <div className="bg-[#128C7E] px-3 py-2">
                  <p className="text-white text-[10px] font-bold">Rahul Sharma</p>
                  <p className="text-white/60 text-[9px]">Order: 2 items</p>
                </div>
                <div className="p-2.5 bg-[#ECE5DD]">
                  <div className="bg-[#DCF8C6] rounded-xl p-2 text-[9px]">
                    <p className="font-bold text-zinc-800 mb-1">📋 Order Summary</p>
                    <p className="text-zinc-700">Amul Butter (500g) ×3</p>
                    <p className="text-zinc-700">Parle-G Biscuits ×2</p>
                    <p className="text-[8px] text-zinc-400 mt-1 italic">Auto-generated ✓</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── Mobile: lifestyle photo + app preview ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:hidden mt-8"
        >
          <div className="relative rounded-2xl overflow-hidden border border-cream-border shadow-lg aspect-[16/9]">
            <Image
              src="/images/hero-kirana.png"
              alt="Indian kirana store owner using Shubh Labh device on phone call"
              fill
              sizes="100vw"
              className="object-cover object-[center_20%]"
              priority
            />
            {/* Floating app badge bottom-right */}
            <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl p-2.5 shadow-lg border border-cream-border max-w-[170px]">
              <div className="bg-[#128C7E] rounded-t-lg px-2.5 py-1.5 -mx-0.5 -mt-0.5 rounded-tl-xl rounded-tr-xl">
                <p className="text-white text-[10px] font-bold">Rahul Sharma</p>
              </div>
              <div className="pt-1.5">
                <p className="text-[9px] font-bold text-ink mb-0.5">📋 Order Summary</p>
                <p className="text-[9px] text-text-muted">Amul Butter ×3 · Parle-G ×2</p>
                <p className="text-[8px] text-green-600 font-bold mt-0.5">✓ Auto-extracted</p>
              </div>
            </div>
            {/* Recording badge top-left */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-ink/70 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse" />
              <span className="text-[10px] text-white font-bold">Recording</span>
            </div>
          </div>
          <p className="text-center text-xs text-text-muted mt-2.5 font-medium">{h.mobileCaption}</p>
        </motion.div>
      </Container>
    </section>
  );
}
