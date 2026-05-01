"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

export default function FAQ() {
  const { t } = useLanguage();
  const f = t.faq;
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-14 sm:py-20 lg:py-28 bg-cream relative overflow-hidden">
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-saffron-dark">{f.eyebrow}</span>
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink">{f.h2}</h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-text-muted">{f.subtitle}</p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {f.items.map((item, index) => (
            <motion.div key={item.q} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.06 }}
              className="rounded-2xl bg-white border border-cream-border overflow-hidden">
              <button onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex items-center gap-4 p-5 sm:p-6 text-left cursor-pointer group min-h-[60px]">
                <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${open === index ? "bg-saffron text-white" : "bg-saffron-surface border border-saffron-border text-saffron group-hover:bg-saffron group-hover:text-white group-hover:border-saffron"}`}>
                  <ChevronDown size={15} className={`transition-transform duration-300 ${open === index ? "rotate-180" : ""}`} />
                </div>
                <span className={`font-bold text-sm sm:text-base flex-1 leading-snug transition-colors duration-200 ${open === index ? "text-saffron-dark" : "text-ink group-hover:text-saffron-dark"}`}>
                  {item.q}
                </span>
              </button>
              <AnimatePresence>
                {open === index && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeInOut" }}>
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                      <div className="ml-10 sm:ml-12 text-sm sm:text-base text-text-muted leading-relaxed border-t border-cream-border pt-4">
                        {item.a}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
