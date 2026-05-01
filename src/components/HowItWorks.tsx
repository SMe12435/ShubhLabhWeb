"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

const stepImages = [
  {
    src: "/images/device-angle.png",
    alt: "Shubh Labh snapping onto back of iPhone with MagSafe",
    contain: false,
  },
  {
    src: "/images/hero-wholesaler.png",
    alt: "Businessman on call in warehouse with Shubh Labh device on phone",
    contain: false,
  },
  {
    src: "/images/app-both-screens.png",
    alt: "Shubh Labh app showing auto-extracted order summary",
    contain: true,
  },
];

export default function HowItWorks() {
  const { t } = useLanguage();
  const h = t.howItWorks;

  return (
    <section
      id="how-it-works"
      className="py-14 sm:py-20 lg:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FDFAF0 0%, #FFF8DC 100%)" }}
    >
      {/* Subtle diamond grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.018]"
        style={{
          backgroundImage: `linear-gradient(45deg, #D97706 25%, transparent 25%), linear-gradient(-45deg, #D97706 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #D97706 75%), linear-gradient(-45deg, transparent 75%, #D97706 75%)`,
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 0 12px, 12px -12px, -12px 0px",
        }}
      />

      <Container className="relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-5 sm:mb-6">
            <div className="h-px w-8 sm:w-12 bg-saffron/40" />
            <span className="text-lg sm:text-xl">✨</span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-saffron-dark">{h.eyebrowHi}</span>
            <span className="text-lg sm:text-xl">✨</span>
            <div className="h-px w-8 sm:w-12 bg-saffron/40" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink">{h.h2}</h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-text-muted">{h.subtitle}</p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-10 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-6 lg:gap-10">
          {h.steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col"
            >
              {/* Step image */}
              <div className="relative mb-5 sm:mb-6 aspect-[4/3]">
                <div className={`absolute inset-0 ${stepImages[index].contain ? "" : "rounded-2xl overflow-hidden border border-cream-border shadow-md bg-cream-dark"}`}>
                  <Image
                    src={stepImages[index].src}
                    alt={stepImages[index].alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className={stepImages[index].contain ? "object-contain drop-shadow-xl" : "object-cover object-[center_20%]"}
                  />
                </div>
                {/* Step number badge — always visible, sits above image */}
                <div className="absolute top-3 left-3 z-10 w-9 h-9 rounded-full bg-gradient-to-br from-saffron-dark to-saffron text-white text-sm font-extrabold flex items-center justify-center shadow-lg shadow-saffron/30">
                  {step.number}
                </div>
              </div>

              {/* Step text */}
              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-extrabold text-ink mb-2 sm:mb-3">{step.title}</h3>
                <p className="text-text-muted leading-relaxed text-sm">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom connector — desktop only */}
        <div className="hidden sm:flex items-center justify-center gap-6 lg:gap-8 mt-10 pt-8 border-t border-cream-border flex-wrap">
          {h.connector.map((label, i) => (
            <div key={label} className="flex items-center gap-6 lg:gap-8">
              <div className="flex items-center gap-2 text-sm text-text-muted font-medium">
                <span className={`w-2 h-2 rounded-full shrink-0 ${i === 2 ? "bg-green-500" : "bg-saffron"}`} />
                {label}
              </div>
              {i < 2 && <div className="h-px w-8 lg:w-12 bg-saffron/20" />}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
