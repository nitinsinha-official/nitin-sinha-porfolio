"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, Briefcase, Sparkles } from "lucide-react";
import { NAV_ITEMS, SITE_META } from "@/data/portfolioData";
import { usePortfolioMode } from "@/context/ModeContext";

const SPRING_SNAPPY = { type: "spring" as const, stiffness: 260, damping: 24 };

export function Navbar() {
  const { mode, toggleMode, activeSection, setActiveSection } = usePortfolioMode();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Magnetic wordmark coordinates
  const logoRef = useRef<HTMLAnchorElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 300, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 300, damping: 20 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogoMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!logoRef.current) return;
    const rect = logoRef.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    rawX.set(offsetX);
    rawY.set(offsetY);
  };

  const handleLogoLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const scrollToSection = (href: string, id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-3 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <nav
        className={`relative overflow-hidden pointer-events-auto flex items-center justify-between gap-4 rounded-full border-[1.5px] border-[#1C1B19]/75 ring-1 ring-inset ring-[#D94E28]/25 transition-all duration-300 ${
          scrolled
            ? "w-full max-w-5xl bg-[#F5F2EB]/96 px-5 py-2 shadow-[0_14px_34px_-8px_rgba(28,27,25,0.24),0_0_0_4px_rgba(245,242,235,0.82)]"
            : "w-full max-w-6xl bg-[#F5F2EB]/92 px-6 py-2.5 shadow-[0_12px_28px_-6px_rgba(28,27,25,0.18),0_0_0_4px_rgba(245,242,235,0.72)]"
        }`}
      >
        {/* Soft Warm Lamp Light Effect Inside Header */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-48 rounded-full bg-gradient-to-r from-transparent via-[#D94E28]/70 to-transparent"
        />
        <span
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 65% 115% at 50% 0%, rgba(217, 78, 40, 0.16) 0%, rgba(236, 231, 220, 0.4) 55%, transparent 100%)",
          }}
          className="pointer-events-none absolute inset-0 -z-10"
        />
        {/* Left: Magnetic Wordmark + Spinning Geometric Mark */}
        <motion.a
          ref={logoRef}
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#home", "home");
          }}
          onMouseMove={handleLogoMove}
          onMouseLeave={handleLogoLeave}
          style={{ x: springX, y: springY }}
          className="group flex items-center gap-2 select-none pr-2"
        >
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            className="inline-flex h-4 w-4 items-center justify-center text-[#D94E28]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
              <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
            </svg>
          </motion.span>
          <span className="font-serif text-3xl font-bold leading-none tracking-tight text-[#1C1B19]">
            {SITE_META.wordmark}
          </span>
        </motion.a>

        <span
          aria-hidden="true"
          className="hidden md:block h-6 w-[1px] bg-[#1C1B19]/15"
        />

        {/* Center: Desktop Nav Links with sliding layoutId pill + snappy text-roll */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href, item.id);
                  }}
                  className={`relative z-10 block px-4 py-1.5 text-base font-mono font-bold uppercase tracking-wider transition-colors ${
                    isActive ? "text-[#F5F2EB]" : "text-[#1C1B19] hover:text-[#D94E28]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 -z-10 rounded-full bg-[#1C1B19]"
                    />
                  )}
                  <span className="relative inline-block overflow-hidden h-5 leading-5 group">
                    <span className="block transition-transform duration-200 ease-out group-hover:-translate-y-5">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="block transition-transform duration-200 ease-out group-hover:-translate-y-5"
                    >
                      {item.label}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <span
          aria-hidden="true"
          className="hidden md:block h-6 w-[1px] bg-[#1C1B19]/15"
        />

        {/* Right: Recruiter vs Friend Mode Pill Switch + Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={`Switch to ${mode === "recruiter" ? "Friend" : "Recruiter"} Mode`}
            className={`relative flex items-center gap-1.5 rounded-full border px-1.5 py-1 text-sm font-mono font-bold transition-colors cursor-pointer ${
              mode === "friend"
                ? "border-[#D94E28] bg-[#D94E28]/12 text-[#1C1B19]"
                : "border-[#1C1B19]/20 bg-[#F5F2EB] text-[#1C1B19]"
            }`}
          >
            <span
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 transition-all ${
                mode === "recruiter"
                  ? "bg-[#1C1B19] text-[#F5F2EB] shadow-xs"
                  : "text-[#1C1B19]/75"
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Pro</span>
            </span>
            <span
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 transition-all ${
                mode === "friend"
                  ? "bg-[#D94E28] text-[#F5F2EB] shadow-xs"
                  : "text-[#1C1B19]/75"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Fun</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D2C5] bg-[#F5F2EB] text-[#1C1B19]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={SPRING_SNAPPY}
            className="pointer-events-auto absolute top-16 left-4 right-4 rounded-2xl border border-[#D8D2C5] bg-[#F5F2EB]/98 p-4 shadow-xl md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href, item.id);
                    }}
                    className={`rounded-xl px-3 py-2.5 text-xs font-mono uppercase tracking-wider border ${
                      isActive
                        ? "bg-[#1C1B19] text-[#F5F2EB] border-[#1C1B19]"
                        : "bg-[#ECE7DC] text-[#1C1B19] border-[#D8D2C5]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
