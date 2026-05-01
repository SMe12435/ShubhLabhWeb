"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "./ui/Container";

function DiyaIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 4C16 4 13 9 13 12C13 13.657 14.343 15 16 15C17.657 15 19 13.657 19 12C19 9 16 4 16 4Z" fill="#F59E0B"/>
      <path d="M16 5C16 5 14.5 9.5 14.5 12C14.5 13.381 15.119 14.5 16 14.5V5Z" fill="#FCA811" opacity="0.6"/>
      <rect x="15.5" y="14" width="1" height="3" fill="#78350F" rx="0.5"/>
      <path d="M8 19C8 19 7 22 7 23C7 25.761 11.134 28 16 28C20.866 28 25 25.761 25 23C25 22 24 19 24 19H8Z" fill="#D97706"/>
      <path d="M8 19H24L23 21H9L8 19Z" fill="#B45309" opacity="0.5"/>
      <ellipse cx="16" cy="20.5" rx="5" ry="1.5" fill="#FCA811" opacity="0.3"/>
    </svg>
  );
}

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.howItWorks, href: "#how-it-works" },
    { label: t.nav.useCases, href: "#use-cases" },
    { label: t.nav.pricing, href: "#pricing" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className={`transition-all duration-300 ${scrolled ? "py-2" : "py-3"}`}>
        <Container>
          <div className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
            scrolled
              ? "bg-cream/97 backdrop-blur-xl shadow-lg shadow-ink/8 border border-cream-border"
              : "bg-cream/90 backdrop-blur-lg border border-cream-border"
          }`}>

            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-saffron to-saffron-dark rounded-xl flex items-center justify-center shadow-md shadow-saffron/30">
                <DiyaIcon size={22} />
              </div>
              <div className="leading-none">
                <p className="font-extrabold text-lg text-ink tracking-tight">Shubh Labh</p>
                <p className="text-[10px] text-saffron font-bold tracking-[0.1em]">शुभ लाभ</p>
              </div>
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-text-muted hover:text-saffron-dark transition-colors duration-200 cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              {/* Language toggle */}
              <button
                onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-cream-border bg-white hover:border-saffron/40 transition-all duration-200 cursor-pointer"
                title={language === "en" ? "हिंदी में पढ़ें" : "Read in English"}
              >
                <span className="text-base leading-none">{language === "en" ? "🇮🇳" : "🇬🇧"}</span>
                <span className="text-xs font-bold text-text-muted">{language === "en" ? "हिंदी" : "EN"}</span>
              </button>

              <a
                href="/order"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full font-bold text-sm text-ink cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg, #D4AF37, #F0C954)", boxShadow: "0 4px 14px rgba(184,134,11,0.25)" }}
              >
                {t.nav.orderNow}
              </a>
            </div>

            <button
              className="md:hidden cursor-pointer p-2.5 -mr-1 text-ink hover:text-saffron transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileOpen && (
            <div className="md:hidden mt-2 rounded-2xl bg-cream/98 backdrop-blur-xl border border-cream-border p-4 shadow-xl shadow-ink/10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center py-3.5 text-base font-semibold text-text-muted hover:text-saffron-dark transition-colors border-b border-cream-border last:border-0"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 space-y-2">
                <button
                  onClick={() => { setLanguage(language === "en" ? "hi" : "en"); setMobileOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full border border-cream-border bg-white text-sm font-bold text-text-muted cursor-pointer"
                >
                  <span>{language === "en" ? "🇮🇳" : "🇬🇧"}</span>
                  <span>{language === "en" ? "हिंदी में पढ़ें" : "Read in English"}</span>
                </button>
                <a
                  href="/order"
                  className="w-full flex items-center justify-center px-5 py-3 rounded-full font-bold text-sm text-ink cursor-pointer"
                  style={{ background: "linear-gradient(135deg, #D4AF37, #F0C954)" }}
                  onClick={() => setMobileOpen(false)}
                >
                  {t.nav.orderNowPrice}
                </a>
              </div>
            </div>
          )}
        </Container>
      </div>
    </nav>
  );
}
