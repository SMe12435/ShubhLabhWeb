"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

const avatarColors = ["bg-saffron-dark text-white", "bg-ink text-white", "bg-gold text-white"];

export default function Testimonials() {
  const { t } = useLanguage();
  const tm = t.testimonials;

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 border-motif" />
      <Container>
        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 mb-14 sm:mb-20">
          {tm.stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center p-4 sm:p-6 rounded-2xl bg-cream border border-cream-border relative overflow-hidden group">
              <div className="absolute -top-4 -right-4 w-14 h-14 bg-saffron/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
              <p className="relative text-2xl sm:text-3xl lg:text-4xl font-extrabold text-saffron">{stat.value}</p>
              <p className="text-xs sm:text-sm text-ink font-semibold mt-1 leading-tight">{stat.label}</p>
              <p className="text-[10px] text-text-muted mt-0.5 hidden sm:block">{stat.sub}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-saffron-dark">{tm.eyebrow}</span>
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink">{tm.h2}</h2>
        </motion.div>

        {/* Cards — horizontal scroll on mobile */}
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
          {tm.items.map((item, index) => (
            <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.12 }}
              className="relative p-5 sm:p-7 rounded-2xl border border-cream-border bg-cream hover:border-saffron/30 hover:shadow-lg hover:shadow-saffron/5 transition-all duration-200">
              <div className="text-4xl sm:text-5xl font-serif text-saffron/20 leading-none mb-3 sm:mb-4 select-none">&ldquo;</div>
              <div className="flex items-center gap-1 mb-3 sm:mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} className={i < item.stars ? "fill-saffron text-saffron" : "fill-cream-border text-cream-border"} />
                ))}
              </div>
              <p className="text-text leading-relaxed mb-5 sm:mb-6 text-sm sm:text-[15px] italic">{item.quote}</p>
              <div className="flex items-center gap-3 pt-4 sm:pt-5 border-t border-cream-border">
                <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-extrabold text-xs shrink-0 ${avatarColors[index]}`}>
                  {item.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p className="font-extrabold text-ink text-sm">{item.name}</p>
                  <p className="text-xs text-text-muted">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
