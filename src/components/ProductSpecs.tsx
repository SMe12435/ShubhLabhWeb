"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Ruler, Weight, Battery, Smartphone, Bluetooth, HardDrive } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

const icons = [Ruler, Weight, Battery, Smartphone, Bluetooth, HardDrive];

export default function ProductSpecs() {
  const { t } = useLanguage();
  const s = t.specs;

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-cream relative overflow-hidden">
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-saffron-dark">{s.eyebrow}</span>
            <div className="h-px w-10 sm:w-12 bg-saffron/40" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink">
            {s.h2a}<br />
            <span className="text-saffron">{s.h2b}</span>
          </h2>
        </motion.div>

        {/* Device showcase + specs side by side on desktop */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-8 sm:mb-10">

          {/* Device images */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid grid-cols-2 gap-3">
            {/* Main: device on phone (large) */}
            <div className="col-span-2 relative rounded-2xl overflow-hidden border border-cream-border shadow-lg aspect-[16/10]">
              <Image
                src="/images/device-on-phone.png"
                  alt="Shubh Labh device magnetically attached to iPhone"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-cream-border">
                <p className="text-[10px] font-extrabold text-ink">MagSafe Active ●</p>
              </div>
            </div>

            {/* OLED close-up */}
            <div className="relative rounded-2xl overflow-hidden border border-cream-border shadow-md aspect-square">
              <Image
                src="/images/device-oled.png"
                alt="Shubh Labh OLED display showing device active status"
                fill
                sizes="25vw"
                className="object-cover object-center"
              />
              <div className="absolute bottom-2 left-0 right-0 px-2">
                <p className="text-center text-[9px] font-bold text-white/80 bg-ink/50 rounded-full py-0.5">0.96&rdquo; OLED Display</p>
              </div>
            </div>

            {/* Standalone device */}
            <div className="relative rounded-2xl overflow-hidden border border-cream-border shadow-md aspect-square">
              <Image
                src="/images/device-standalone.png"
                alt="Shubh Labh leather device standalone"
                fill
                sizes="25vw"
                className="object-cover object-center"
              />
              <div className="absolute bottom-2 left-0 right-0 px-2">
                <p className="text-center text-[9px] font-bold text-white/80 bg-ink/50 rounded-full py-0.5">Premium Leather</p>
              </div>
            </div>
          </motion.div>

          {/* Specs grid */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid grid-cols-2 gap-3">
            {s.items.map((spec, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={spec.label}
                  className="group flex items-center gap-3 p-4 rounded-2xl bg-white border border-cream-border hover:border-saffron/30 hover:shadow-lg hover:shadow-saffron/5 transition-all duration-200 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-saffron-surface border border-saffron-border flex items-center justify-center shrink-0 group-hover:bg-saffron/15 transition-colors duration-200">
                    <Icon size={18} className="text-saffron-dark" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wide">{spec.label}</p>
                    <p className="text-sm font-extrabold text-ink leading-tight">{spec.value}</p>
                    <p className="text-[10px] text-text-light leading-snug">{spec.note}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* What's in the box */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="p-5 sm:p-7 rounded-2xl bg-white border border-cream-border">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 bg-saffron-surface border border-saffron-border rounded-lg flex items-center justify-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h3 className="font-extrabold text-ink text-sm sm:text-base">{s.boxTitle}</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {s.boxItems.map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-saffron-surface border border-saffron-border flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17L4 12" stroke="#D97706" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span className="text-sm text-text-muted font-medium leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
