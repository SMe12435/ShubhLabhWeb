"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

function RangoliRing({ size = 200, className = "" }: { size?: number; className?: string }) {
  const dots = 16;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="100" cy="100" r="95" stroke="#D97706" strokeWidth="0.8" opacity="0.2" />
      <circle cx="100" cy="100" r="75" stroke="#B8860B" strokeWidth="0.8" opacity="0.2" />
      <circle cx="100" cy="100" r="55" stroke="#D97706" strokeWidth="1" opacity="0.18" />
      {/* Dot ring */}
      {Array.from({ length: dots }).map((_, i) => {
        const angle = (i / dots) * Math.PI * 2 - Math.PI / 2;
        return (
          <circle key={i} cx={100 + 85 * Math.cos(angle)} cy={100 + 85 * Math.sin(angle)} r="3" fill="#D97706" opacity="0.25" />
        );
      })}
      {/* Inner petals */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return (
          <ellipse
            key={i}
            cx={100 + 22 * Math.cos(angle)}
            cy={100 + 22 * Math.sin(angle)}
            rx="5"
            ry="12"
            fill="#D97706"
            opacity="0.18"
            transform={`rotate(${(angle * 180) / Math.PI + 90} ${100 + 22 * Math.cos(angle)} ${100 + 22 * Math.sin(angle)})`}
          />
        );
      })}
      <circle cx="100" cy="100" r="10" fill="#D97706" opacity="0.15" />
      <circle cx="100" cy="100" r="4" fill="#B8860B" opacity="0.4" />
    </svg>
  );
}

export default function LanguagePopup() {
  const { hasChosen, setLanguage } = useLanguage();

  return (
    <AnimatePresence>
      {!hasChosen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: "rgba(26, 8, 0, 0.75)", backdropFilter: "blur(8px)" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
            style={{ background: "linear-gradient(160deg, #FDFAF0 0%, #FFF8DC 100%)" }}
          >
            {/* Top border motif */}
            <div className="h-1.5 w-full border-motif" />

            {/* Rangoli decorations */}
            <div className="absolute -top-12 -right-12 opacity-60 pointer-events-none">
              <RangoliRing size={160} />
            </div>
            <div className="absolute -bottom-12 -left-12 opacity-40 pointer-events-none">
              <RangoliRing size={140} />
            </div>

            <div className="relative px-6 py-8 sm:px-8 sm:py-10 text-center">
              {/* Diya icon */}
              <div className="flex justify-center mb-5">
                <div className="w-16 h-16 bg-gradient-to-br from-saffron to-saffron-dark rounded-2xl flex items-center justify-center shadow-lg shadow-saffron/30">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 2C16 2 13 8 13 11C13 12.657 14.343 14 16 14C17.657 14 19 12.657 19 11C19 8 16 2 16 2Z" fill="#FFF8DC"/>
                    <path d="M16 3C16 3 14.5 8 14.5 11C14.5 12.381 15.119 13.5 16 13.5V3Z" fill="white" opacity="0.5"/>
                    <rect x="15.5" y="13" width="1" height="3" fill="#92400E" rx="0.5"/>
                    <path d="M7 18C7 18 6 21.5 6 23C6 25.761 10.477 28 16 28C21.523 28 26 25.761 26 23C26 21.5 25 18 25 18H7Z" fill="#FFF8DC" stroke="#D97706" strokeWidth="1.5"/>
                    <path d="M7 18H25L24 20.5H8L7 18Z" fill="#D97706" opacity="0.3"/>
                    <ellipse cx="16" cy="20" rx="5" ry="1.5" fill="#F59E0B" opacity="0.3"/>
                  </svg>
                </div>
              </div>

              {/* Brand */}
              <p className="font-extrabold text-2xl text-ink">Shubh Labh</p>
              <p className="text-sm text-saffron font-bold tracking-[0.12em] mb-1">शुभ लाभ</p>

              {/* Prompt */}
              <div className="mt-6 mb-2">
                <p className="text-sm font-bold text-text-muted uppercase tracking-[0.12em]">Choose your language</p>
                <p className="text-xs text-text-light mt-0.5">अपनी भाषा चुनें</p>
              </div>

              {/* Ornamental divider */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-cream-border" />
                <span className="text-saffron/50 text-xs">✦</span>
                <div className="flex-1 h-px bg-cream-border" />
              </div>

              {/* Language buttons */}
              <div className="grid grid-cols-2 gap-4">
                {/* English */}
                <button
                  onClick={() => setLanguage("en")}
                  className="group relative flex flex-col items-center gap-2 sm:gap-3 p-4 sm:p-6 rounded-2xl border-2 border-cream-border bg-white hover:border-saffron hover:shadow-lg hover:shadow-saffron/10 transition-all duration-200 cursor-pointer min-h-[110px]"
                >
                  <div className="text-3xl sm:text-4xl select-none">🇬🇧</div>
                  <div>
                    <p className="font-extrabold text-base sm:text-lg text-ink">English</p>
                    <p className="text-xs text-text-muted font-medium">International</p>
                  </div>
                  {/* Hover indicator */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-saffron to-gold-light rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                </button>

                {/* Hindi */}
                <button
                  onClick={() => setLanguage("hi")}
                  className="group relative flex flex-col items-center gap-2 sm:gap-3 p-4 sm:p-6 rounded-2xl border-2 border-cream-border bg-white hover:border-saffron hover:shadow-lg hover:shadow-saffron/10 transition-all duration-200 cursor-pointer min-h-[110px]"
                >
                  <div className="text-3xl sm:text-4xl select-none">🇮🇳</div>
                  <div>
                    <p className="font-extrabold text-base sm:text-lg text-ink">हिंदी</p>
                    <p className="text-xs text-text-muted font-medium">Hindi</p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-saffron to-gold-light rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                </button>
              </div>

              <p className="mt-6 text-xs text-text-light">
                You can change this anytime • बाद में भी बदल सकते हैं
              </p>
            </div>

            {/* Bottom border motif */}
            <div className="h-1.5 w-full border-motif" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
