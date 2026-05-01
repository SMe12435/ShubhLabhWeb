"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

export default function Problem() {
  const { t } = useLanguage();
  const p = t.problem;

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute right-8 top-1/2 -translate-y-1/2 text-[100px] sm:text-[140px] font-extrabold text-saffron/4 leading-none pointer-events-none select-none hidden lg:block" aria-hidden="true">
        {p.watermark}
      </div>
      <Container>
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <span className="text-lg sm:text-xl">🪔</span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-saffron">{p.eyebrow}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink mb-7 sm:mb-10 leading-tight">{p.h2}</h2>

            <div className="space-y-4 sm:space-y-5 text-base sm:text-lg text-text-muted leading-relaxed">
              <p>{p.p1}</p>
              <p>{p.p2}</p>
              <p>{p.p3}</p>
            </div>

            <div className="mt-8 sm:mt-10 border-l-4 border-saffron pl-5 sm:pl-6 py-1">
              <p className="text-lg sm:text-xl font-bold text-ink leading-snug whitespace-pre-line">{p.quote}</p>
              <p className="text-base sm:text-lg text-saffron-dark font-bold mt-3 sm:mt-4">{p.cta}</p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
