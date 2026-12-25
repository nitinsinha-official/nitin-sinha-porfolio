"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { PortfolioMode } from "@/data/portfolioData";

interface ModeContextValue {
  mode: PortfolioMode;
  setMode: (mode: PortfolioMode) => void;
  toggleMode: () => void;
  activeSection: string;
  setActiveSection: (id: string) => void;
}

const ModeContext = createContext<ModeContextValue | null>(null);

const SECTION_IDS = [
  "home",
  "skills",
  "lab",
  "leovantage",
  "projects",
  "about",
  "contact",
];

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<PortfolioMode>("recruiter");
  const [activeSection, setActiveSection] = useState<string>("home");

  const toggleMode = () => {
    setMode((prev) => (prev === "recruiter" ? "friend" : "recruiter"));
  };

  useEffect(() => {
    const updateActiveSection = () => {
      // If scrolled near the bottom of the page (Contact + Footer), lock to "contact"
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 120) {
        setActiveSection("contact");
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let current = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <ModeContext.Provider
      value={{ mode, setMode, toggleMode, activeSection, setActiveSection }}
    >
      {children}
    </ModeContext.Provider>
  );
}

export function usePortfolioMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) {
    throw new Error("usePortfolioMode must be used within a ModeProvider");
  }
  return ctx;
}
