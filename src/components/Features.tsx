"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WifiOff, Mic, FileText, ShoppingCart, CalendarCheck, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

const icons = [WifiOff, Mic, FileText, ShoppingCart, CalendarCheck, Users];

export default function Features() {
  const { t } = useLanguage();
  const f = t.features;

  return (
    <section id="features" className="py-14 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute left-6 top-1/2 -translate-y-1/2 text-[100px] sm:text-[120px] font-extrabold text-saffron/4 leading-none pointer-events-none select-none hidden lg:block" aria-hidden="true">
        {f.watermark}
      </div>

      <Container className="relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-saffron-dark">{f.eyebrow}</span>
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink">
            {f.h2a}{" "}
            <span className="text-saffron">{f.h2b}</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-text-muted">{f.subtitle}</p>
        </motion.div>

        {/* App screenshots strip — visual proof before feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-14"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center gap-4 sm:gap-6">
            {/* Single combined image on mobile, two separate on desktop */}
            <div className="w-full max-w-[400px] sm:hidden">
              <Image
                src="/images/app-both-screens.png"
                alt="Shubh Labh app — orders list and order detail screens"
                width={800}
                height={500}
                className="w-full h-auto drop-shadow-xl"
              />
            </div>
            {/* Desktop: two separate images, no extra frame */}
            <div className="hidden sm:block shrink-0">
              <Image
                src="/images/app-orders-list.png"
                alt="Shubh Labh orders list"
                width={180}
                height={320}
                className="w-[160px] lg:w-[180px] h-auto drop-shadow-xl"
              />
            </div>
            <div className="hidden sm:block shrink-0 mt-6">
              <Image
                src="/images/app-order-detail.png"
                alt="Shubh Labh order detail"
                width={180}
                height={320}
                className="w-[160px] lg:w-[180px] h-auto drop-shadow-xl"
              />
            </div>
            {/* Label — desktop only */}
            <div className="hidden sm:flex flex-col justify-center pl-2 max-w-[200px] self-center">
              <p className="text-xs font-extrabold uppercase tracking-wider text-saffron-dark mb-2">Real App. Real Orders.</p>
              <p className="text-sm text-text-muted leading-relaxed">Every call automatically turns into a clean order summary — with items, quantities, and follow-ups. No typing, no mistakes.</p>
            </div>
          </div>
          <p className="sm:hidden text-center text-xs text-text-muted mt-2 font-medium">Every call → order summary, automatically</p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 sm:gap-6">
          {f.items.map((feature, index) => {
            const Icon = icons[index];
            const isStar = "star" in feature && feature.star;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`group relative p-5 sm:p-7 rounded-2xl border transition-all duration-200 cursor-default ${isStar ? "bg-gradient-to-br from-saffron-dark to-saffron text-white border-saffron" : "bg-cream border-cream-border hover:border-saffron/30 hover:shadow-lg hover:shadow-saffron/5"}`}
              >
                {isStar && (
                  <>
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full pointer-events-none" />
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/5 rounded-full pointer-events-none" />
                  </>
                )}
                <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-4 sm:mb-5 transition-colors duration-200 ${isStar ? "bg-white/15" : "bg-saffron-surface group-hover:bg-saffron/14 border border-saffron-border"}`}>
                  <Icon size={20} className={isStar ? "text-white" : "text-saffron"} />
                </div>
                {isStar && "badge" in feature && feature.badge && (
                  <span className="relative inline-block text-[10px] font-bold uppercase tracking-wider text-white/70 bg-white/15 px-2.5 py-1 rounded-full mb-3">
                    {feature.badge}
                  </span>
                )}
                <h3 className={`text-base sm:text-lg font-extrabold mb-2 ${isStar ? "text-white" : "text-ink"}`}>{feature.title}</h3>
                <p className={`leading-relaxed text-sm ${isStar ? "text-white/80" : "text-text-muted"}`}>{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
