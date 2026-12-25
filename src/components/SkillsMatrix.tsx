"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { CheckCircle2, Layers } from "lucide-react";
import {
  SKILL_CATEGORIES,
  SKILLS_DATA,
  type SkillCategory,
} from "@/data/portfolioData";
import { usePortfolioMode } from "@/context/ModeContext";

const SPRING_LAYOUT = { type: "spring" as const, stiffness: 260, damping: 24 };

export function SkillsMatrix() {
  const { mode } = usePortfolioMode();
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>("All");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const isFriend = mode === "friend";
  const filteredSkills =
    selectedCategory === "All"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === selectedCategory);

  const getCardMotion = (idx: number) => {
    if (hoveredIndex === null) {
      return { scale: 1, x: 0, y: 0, opacity: 1 };
    }
    if (idx === hoveredIndex) {
      return { scale: 1.06, x: 0, y: -8, opacity: 1 };
    }

    const cols = 3;
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    const hRow = Math.floor(hoveredIndex / cols);
    const hCol = hoveredIndex % cols;

    const pushX = row === hRow ? (col < hCol ? -12 : col > hCol ? 12 : 0) : (col < hCol ? -5 : col > hCol ? 5 : 0);
    const pushY = row < hRow ? -8 : row > hRow ? 8 : 0;

    return {
      scale: 0.96,
      x: pushX,
      y: pushY,
      opacity: 0.84,
    };
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#161513] bg-lab-grid text-[#F5F2EB] border-b border-[#35322D]"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-[#D94E28] font-semibold">
              <Layers className="h-4 w-4" /> Proof Over Percentages
            </span>
            <h2 className="mt-2 font-serif text-5xl sm:text-6xl text-[#F5F2EB] tracking-tight flex flex-wrap items-baseline gap-x-4">
              <motion.span
                initial={{ opacity: 0 }}
                animate={
                  isInView
                    ? {
                        opacity: [0, 1, 0.15, 1, 0.2, 1],
                        textShadow: [
                          "0 0 0px rgba(217, 78, 40, 0)",
                          "0 0 28px rgba(217, 78, 40, 0.85)",
                          "0 0 4px rgba(217, 78, 40, 0.2)",
                          "0 0 24px rgba(217, 78, 40, 0.75)",
                          "0 0 10px rgba(217, 78, 40, 0.35)",
                        ],
                      }
                    : { opacity: 0 }
                }
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="text-[#D94E28]"
              >
                SKILLS —
              </motion.span>
              <span>
                {isFriend ? "Things I Actually Do." : "Capabilities & Proof of Work."}
              </span>
            </h2>
          </div>
          <p className="font-mono text-sm sm:text-base text-[#F5F2EB]/75 max-w-sm">
            No arbitrary 85% progress bars. Just real tools, honest notes, and shipped outputs.
          </p>
        </div>

        {/* Horizontal Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative z-10 rounded-full border px-5 py-2 font-mono text-sm uppercase tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#F5F2EB] text-[#161513] font-semibold"
                    : "border-[#35322D] bg-[#23211E] text-[#F5F2EB] hover:border-[#D94E28]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={SPRING_LAYOUT}
                    className="absolute inset-0 -z-10 rounded-full bg-[#F5F2EB]"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Layout-Animated Skill Cards with Magnetic Neighbor Parting */}
        <motion.div
          layout
          onMouseLeave={() => setHoveredIndex(null)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const target = getCardMotion(idx);
              const isHovered = hoveredIndex === idx;

              return (
                <motion.article
                  key={skill.id}
                  layout
                  onMouseEnter={() => setHoveredIndex(idx)}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{
                    opacity: target.opacity,
                    scale: target.scale,
                    x: target.x,
                    y: target.y,
                  }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  style={{
                    zIndex: isHovered ? 20 : 1,
                    background: isHovered
                      ? "linear-gradient(145deg, #2D2823 0%, #23211E 62%, #31211B 100%)"
                      : "#23211E",
                    boxShadow: isHovered
                      ? "0 24px 48px -12px rgba(217, 78, 40, 0.26), 0 12px 24px rgba(0, 0, 0, 0.48)"
                      : "0 8px 24px rgba(0, 0, 0, 0.22)",
                  }}
                  className={`relative overflow-hidden flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-colors duration-200 ${
                    isHovered ? "border-[#D94E28]" : "border-[#35322D]"
                  }`}
                >
                  {/* Crisp top terracotta highlight bar on hover */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-0 h-[2px] bg-[#D94E28] transition-all duration-300 ${
                      isHovered ? "w-full" : "w-0"
                    }`}
                  />
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="rounded-md bg-[#161513] border border-[#35322D] px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#F5F2EB]/75">
                      {skill.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl text-[#F5F2EB]">
                    {skill.name}
                  </h3>
                  <p className="mt-2.5 text-base sm:text-lg text-[#F5F2EB]/80 leading-relaxed">
                    {isFriend ? skill.funNote : skill.proNote}
                  </p>
                </div>

                {/* Proof / Output Badge */}
                <div className="mt-6 pt-4 border-t border-[#35322D] flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#F5F2EB]/60">
                    Proof / Output
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D94E28]/15 border border-[#D94E28]/40 px-3 py-1 font-mono text-xs font-medium text-[#F5F2EB]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#D94E28]" />
                    {skill.proofBadge}
                  </span>
                </div>
              </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
