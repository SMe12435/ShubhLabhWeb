"use client";

import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

function DiyaIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="16" cy="23" rx="10" ry="5" fill="#D97706" opacity="0.85"/>
      <ellipse cx="16" cy="23" rx="7" ry="3.2" fill="#B8860B" opacity="0.6"/>
      <ellipse cx="16" cy="21.5" rx="2.5" ry="1.4" fill="#1A0800" opacity="0.4"/>
      <path d="M16 21.5 Q14 14 16 8 Q18 14 16 21.5Z" fill="#F59E0B" opacity="0.9"/>
      <path d="M16 19 Q14.5 14 16 10 Q17.5 14 16 19Z" fill="#FCD34D" opacity="0.85"/>
      <path d="M16 17 Q15.2 14 16 12 Q16.8 14 16 17Z" fill="white" opacity="0.7"/>
    </svg>
  );
}

export default function Footer() {
  const { t } = useLanguage();
  const f = t.footer;

  const linkCols = Object.entries(f.links) as unknown as [string, string[]][];

  return (
    <footer className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, #1A0800 0%, #0D0400 100%)" }}>
      <div className="h-1 border-motif" />

      <Container className="relative z-10 py-12 sm:py-14 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 sm:gap-8 mb-10 sm:mb-12">
          {/* Brand col */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <DiyaIcon />
              <div>
                <p className="text-sm font-extrabold text-white leading-none tracking-wide">Shubh Labh</p>
                <p className="text-[10px] text-saffron/60 leading-none mt-0.5">शुभ लाभ</p>
              </div>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-5 max-w-xs">{f.tagline}</p>
            <div className="flex flex-wrap gap-2">
              {["Made in India 🇮🇳", "Privacy First", "Works Offline"].map((badge) => (
                <span key={badge} className="text-[10px] font-bold text-saffron-bright border border-saffron/20 px-2.5 py-1 rounded-full">{badge}</span>
              ))}
            </div>
          </div>

          {/* Link columns from translations */}
          {linkCols.map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/30 mb-4 sm:mb-5">{heading}</h4>
              <ul className="space-y-2 sm:space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/50 hover:text-saffron-bright transition-colors duration-150 font-medium">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center sm:justify-between gap-3">
          <p className="text-xs sm:text-sm text-white/25 text-center sm:text-left">{f.copyright}</p>
          <p className="text-xs sm:text-sm text-white/25 text-center sm:text-right">{f.madeIn}</p>
        </div>
      </Container>
    </footer>
  );
}
