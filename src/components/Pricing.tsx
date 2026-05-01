"use client";

import { motion } from "framer-motion";
import { Check, Truck, Shield, RotateCcw, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

const guaranteeIcons = [Truck, Shield, RotateCcw];

function OrnamentSVG({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="40" cy="40" r="38" stroke="currentColor" strokeWidth="0.8" opacity="0.3"/>
      <circle cx="40" cy="40" r="30" stroke="currentColor" strokeWidth="0.6" opacity="0.25"/>
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return <ellipse key={i} cx={40 + 16 * Math.cos(angle)} cy={40 + 16 * Math.sin(angle)} rx="4" ry="10" fill="currentColor" opacity="0.25"
          transform={`rotate(${(angle * 180) / Math.PI + 90} ${40 + 16 * Math.cos(angle)} ${40 + 16 * Math.sin(angle)})`} />;
      })}
      <circle cx="40" cy="40" r="7" fill="currentColor" opacity="0.35"/>
      <circle cx="40" cy="40" r="3" fill="currentColor" opacity="0.6"/>
    </svg>
  );
}

export default function Pricing() {
  const { t } = useLanguage();
  const p = t.pricing;

  return (
    <section id="pricing" className="py-14 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[700px] h-[200px] sm:h-[300px] bg-saffron/4 rounded-[50%] blur-[60px] sm:blur-[80px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] sm:w-[500px] h-[150px] sm:h-[200px] bg-gold/5 rounded-[50%] blur-[50px] sm:blur-[60px]" />
      </div>

      <Container className="relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="max-w-2xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
              <div className="h-px w-10 sm:w-12 bg-saffron/40" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-saffron-dark">{p.eyebrow}</span>
              <div className="h-px w-10 sm:w-12 bg-saffron/40" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink">
              {p.h2a}<br /><span className="text-saffron">{p.h2b}</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-text-muted">
              {p.subtitle1}{" "}
              <span className="text-ink font-bold">{p.subtitle2}</span>
            </p>
          </div>

          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-ink/30">
            <div className="h-1.5 w-full border-motif" />
            <div className="relative p-6 sm:p-8 lg:p-10" style={{ background: "linear-gradient(145deg, #2D1200 0%, #1A0800 60%, #3D1A00 100%)" }}>
              {/* Ornaments — smaller on mobile */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 text-saffron opacity-20">
                <OrnamentSVG size={60} />
              </div>
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-gold opacity-15">
                <OrnamentSVG size={48} />
              </div>

              {/* Badge */}
              <div className="relative inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-saffron-surface border border-saffron-border mb-5 sm:mb-6">
                <span className="text-sm">🪔</span>
                <span className="text-[11px] sm:text-xs font-extrabold text-saffron-dark tracking-wide">{p.badge}</span>
              </div>

              {/* Price */}
              <div className="relative flex items-end gap-3 sm:gap-4 mb-1">
                <span className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight" style={{ color: "#E8C537" }}>{p.price}</span>
                <div className="pb-2 sm:pb-3">
                  <p className="text-base sm:text-lg text-white/30 line-through">{p.strikePrice}</p>
                  <p className="text-sm text-saffron-bright font-extrabold">{p.saving}</p>
                </div>
              </div>
              <p className="relative text-white/40 mb-6 sm:mb-8 text-sm">{p.oneTime}</p>

              {/* Included items */}
              <div className="relative grid sm:grid-cols-2 gap-2.5 sm:gap-3 mb-6 sm:mb-8">
                {p.included.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-saffron/20 border border-saffron/30 flex items-center justify-center shrink-0">
                      <Check size={11} className="text-saffron-bright" strokeWidth={3} />
                    </div>
                    <span className="text-sm text-white/75 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a href="/order" className="group relative w-full inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 sm:py-5 rounded-full font-extrabold text-base sm:text-lg cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 min-h-[56px]"
                style={{ background: "linear-gradient(135deg, #D4AF37, #F0C954, #D4AF37)", color: "#1A0800", boxShadow: "0 8px 30px rgba(184,134,11,0.35)" }}>
                {p.cta}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
              </a>

              {/* Guarantees */}
              <div className="relative mt-6 sm:mt-7 flex flex-wrap justify-center gap-3 sm:gap-5 pt-5 sm:pt-6 border-t border-white/10">
                {p.guarantees.map((text, i) => {
                  const Icon = guaranteeIcons[i];
                  return (
                    <span key={text} className="flex items-center gap-1.5 sm:gap-2 text-xs text-white/35 font-medium">
                      <Icon size={12} />{text}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="h-1.5 w-full border-motif" />
          </div>

          <p className="text-center text-xs sm:text-sm text-text-muted mt-5 sm:mt-6 font-medium px-4 sm:px-0">{p.trust}</p>
        </motion.div>
      </Container>
    </section>
  );
}
