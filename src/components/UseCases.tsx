"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

const personaImages: Record<string, { src: string; alt: string }> = {
  order: {
    src: "/images/hero-kirana.png",
    alt: "Kirana store owner on phone call using Shubh Labh",
  },
  wholesale: {
    src: "/images/hero-wholesaler.png",
    alt: "Wholesaler in warehouse on phone call using Shubh Labh",
  },
  asm: {
    src: "/images/hero-wholesaler.png",
    alt: "Area sales manager reviewing team performance",
  },
};

export default function UseCases() {
  const { t } = useLanguage();
  const u = t.useCases;
  const [activeId, setActiveId] = useState<string>(u.items[0].id);
  const activeCase = u.items.find((uc) => uc.id === activeId) ?? u.items[0];
  const persona = personaImages[activeId] ?? personaImages.order;

  return (
    <section id="use-cases" className="py-14 sm:py-20 lg:py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #FFF8DC 0%, #FDFAF0 100%)" }}>
      <Container className="relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-saffron-dark">{u.eyebrow}</span>
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink">
            {u.h2a}<br className="hidden sm:block" /> {u.h2b}
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 sm:gap-3 mb-8 sm:mb-10 justify-start sm:justify-center overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
          {u.items.map((uc) => (
            <button
              key={uc.id}
              onClick={() => setActiveId(uc.id)}
              className={`inline-flex flex-col items-center gap-0.5 px-5 sm:px-7 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer shrink-0 min-h-[60px] ${activeId === uc.id ? "bg-gradient-to-br from-saffron-dark to-saffron text-white shadow-lg shadow-saffron/25" : "bg-white text-text-muted border border-cream-border hover:border-saffron/40 hover:text-saffron-dark"}`}
            >
              <span>{uc.label}</span>
              <span className={`text-[9px] font-normal tracking-wide ${activeId === uc.id ? "text-white/60" : "text-text-light"}`}>{uc.labelSub}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCase.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="max-w-5xl mx-auto"
          >
            <div className="grid lg:grid-cols-[1fr_1.1fr] gap-4 sm:gap-5">
              {/* Left: Persona photo — FIRST on mobile (order-1), left col on desktop */}
              <div className="relative rounded-2xl overflow-hidden border border-cream-border shadow-lg min-h-[200px] sm:min-h-[260px] lg:min-h-0 order-1">
                <Image
                  src={persona.src}
                  alt={persona.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_20%]"
                />
                {/* Overlay caption */}
                <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-ink/70 to-transparent">
                  <p className="text-white text-xs font-bold">{activeCase.label}</p>
                  <p className="text-white/60 text-[10px]">{activeCase.labelSub}</p>
                </div>
              </div>

              {/* Right: Pain + Solution */}
              <div className="flex flex-col gap-4 order-2">
                {/* Pain */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-cream-border relative overflow-hidden flex-1">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-cream-deeper rounded-l-2xl" />
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-text-muted mb-2 sm:mb-3 block">{activeCase.painLabel}</span>
                  <h3 className="text-base sm:text-lg font-extrabold text-ink mb-2 leading-snug">{activeCase.title}</h3>
                  <p className="text-text-muted leading-relaxed text-sm">{activeCase.pain}</p>
                </div>

                {/* Solution */}
                <div className="p-5 sm:p-6 rounded-2xl relative overflow-hidden flex-1" style={{ background: "linear-gradient(135deg, #1A0800 0%, #3D1A00 100%)" }}>
                  <div className="absolute top-0 right-0 w-40 h-40 bg-saffron/10 rounded-full blur-2xl pointer-events-none" />
                  <span className="relative text-[10px] font-extrabold uppercase tracking-[0.15em] text-saffron-bright mb-2 sm:mb-3 block">{activeCase.solutionLabel}</span>
                  <p className="relative text-white/80 leading-relaxed text-sm mb-4">{activeCase.solution}</p>
                  <div className="relative inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-saffron-surface rounded-full border border-saffron-border">
                    <span className="w-2 h-2 bg-saffron rounded-full shrink-0" />
                    <span className="text-sm font-extrabold text-saffron-dark">{activeCase.stat}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
