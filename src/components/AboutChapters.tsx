"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Compass, Sparkles, User } from "lucide-react";
import { ABOUT_ME_DATA, SITE_META } from "@/data/portfolioData";
import { usePortfolioMode } from "@/context/ModeContext";

const SPRING_ZOOM = { type: "spring" as const, stiffness: 300, damping: 24 };

/**
 * Reusable cursor-tracking spotlight + smooth zoom card for About Me
 */
function CursorZoomCard({
  children,
  className = "",
  zoomScale = 1.03,
}: {
  children: React.ReactNode;
  className?: string;
  zoomScale?: number;
}) {
  const spotRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !spotRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotRef.current.style.opacity = "1";
    spotRef.current.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(217, 78, 40, 0.15), transparent 75%)`;
  };

  const handleMouseLeave = () => {
    if (spotRef.current) {
      spotRef.current.style.opacity = "0";
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: zoomScale, y: -6 }}
      transition={SPRING_ZOOM}
      className={`group relative overflow-hidden transition-colors duration-200 hover:border-[#D94E28]/80 hover:z-20 ${className}`}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}

export function AboutChapters() {
  const { mode } = usePortfolioMode();
  const isFriend = mode === "friend";
  const paragraphs = isFriend
    ? ABOUT_ME_DATA.funParagraphs
    : ABOUT_ME_DATA.proParagraphs;

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#161513] bg-lab-grid text-[#F5F2EB] border-b border-[#35322D]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-[#D94E28] font-semibold">
            <User className="h-4 w-4" /> {ABOUT_ME_DATA.eyebrow}
          </span>
          <h2 className="mt-2 font-serif text-5xl sm:text-6xl text-[#F5F2EB] tracking-tight max-w-4xl leading-[1.04]">
            {isFriend ? ABOUT_ME_DATA.funHeadline : ABOUT_ME_DATA.proHeadline}
          </h2>
        </div>

        {/* Main 2-Column Editorial About Layout with Cursor Zoom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Identity Card & Quick Facts */}
          <CursorZoomCard
            zoomScale={1.025}
            className="lg:col-span-5 rounded-3xl border border-[#35322D] bg-[#23211E] p-7 sm:p-9 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.45)]"
          >
            <div>
              <div className="flex items-center gap-4 border-b border-[#35322D] pb-6">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={SPRING_ZOOM}
                  style={{ width: "76px", height: "76px", flexShrink: 0 }}
                  className="overflow-hidden rounded-2xl border border-[#D94E28]/50 bg-[#F5F2EB] p-1"
                >
                  <img
                    src={SITE_META.portraitPath}
                    alt={SITE_META.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                    }}
                    className="rounded-xl"
                  />
                </motion.div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#D94E28] font-bold">
                    PROFILE // 2026
                  </span>
                  <h3 className="font-serif text-3xl text-[#F5F2EB] leading-none mt-1">
                    {SITE_META.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#F5F2EB]/65">
                    {SITE_META.role}
                  </p>
                </div>
              </div>

              {/* Quick Facts (Each row subtly zooms on cursor hover) */}
              <dl className="mt-6 space-y-3">
                {ABOUT_ME_DATA.quickFacts.map((fact) => (
                  <motion.div
                    key={fact.label}
                    whileHover={{ scale: 1.025, x: 6 }}
                    transition={SPRING_ZOOM}
                    className="rounded-xl px-2 py-1.5 -mx-2 border-b border-[#35322D] last:border-b-0 hover:bg-[#161513]/55 transition-colors"
                  >
                    <dt className="font-mono text-xs uppercase tracking-widest text-[#D94E28] font-bold">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-base sm:text-lg font-medium text-[#F5F2EB]/90">
                      {fact.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </div>

            {/* Highlighted Philosophy Note */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={SPRING_ZOOM}
              className="mt-7 rounded-2xl border border-[#D94E28]/50 bg-[#161513] p-5 shadow-[4px_4px_0px_#D94E28]"
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D94E28] font-bold">
                <Sparkles className="h-4 w-4" />
                {isFriend ? "Daily Motto" : "Core Philosophy"}
              </div>
              <p className="mt-1.5 text-base sm:text-lg font-medium text-[#F5F2EB]">
                “{isFriend ? ABOUT_ME_DATA.quoteFun : ABOUT_ME_DATA.quotePro}”
              </p>
            </motion.div>
          </CursorZoomCard>

          {/* Right Column: Story + 3 Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7">
            {/* Bio Narrative */}
            <CursorZoomCard
              zoomScale={1.02}
              className="rounded-3xl border border-[#35322D] bg-[#23211E]/95 p-7 sm:p-10"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F5F2EB]/60 font-semibold">
                  <Compass className="h-4 w-4 text-[#D94E28]" /> Story & Background
                </div>
                {paragraphs.map((text, idx) => (
                  <motion.p
                    key={idx}
                    whileHover={{ scale: 1.015, x: 4 }}
                    transition={SPRING_ZOOM}
                    className="text-lg sm:text-xl text-[#F5F2EB]/85 hover:text-[#F5F2EB] leading-relaxed transition-colors"
                  >
                    {text}
                  </motion.p>
                ))}
              </div>
            </CursorZoomCard>

            {/* 3 Pillars Grid (Stronger zoom pop on hover) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {ABOUT_ME_DATA.pillars.map((pillar) => (
                <CursorZoomCard
                  key={pillar.number}
                  zoomScale={1.06}
                  className="rounded-2xl border border-[#35322D] bg-[#23211E] p-5 sm:p-6"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-[#D94E28]">
                      {pillar.number}
                    </span>
                    <h4
                      style={{ fontFamily: "var(--font-dosis), system-ui, sans-serif" }}
                      className="mt-2 font-sans text-xl font-bold text-[#F5F2EB] group-hover:text-[#D94E28] transition-colors"
                    >
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-[#F5F2EB]/75 leading-relaxed">
                      {isFriend ? pillar.descFun : pillar.descPro}
                    </p>
                  </div>
                </CursorZoomCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
