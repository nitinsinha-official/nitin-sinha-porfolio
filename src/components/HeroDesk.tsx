"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Sparkles } from "lucide-react";
import { HERO_DATA, SITE_META, withBase } from "@/data/portfolioData";
import { usePortfolioMode } from "@/context/ModeContext";

const SPRING_TACTILE = { type: "spring" as const, stiffness: 280, damping: 22 };

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  label: string;
  color: string;
}

const STICKER_LABELS = ["★", "3D", "CSE", "LEO", "⚡", "BLENDER", "GG"];
const STICKER_COLORS = ["#D94E28", "#2E4A3E", "#1C1B19"];

export function HeroDesk() {
  const { mode } = usePortfolioMode();
  const deskRef = useRef<HTMLDivElement>(null);
  const [playBurst, setPlayBurst] = useState<ConfettiPiece[]>([]);
  const [bounceKey, setBounceKey] = useState(0);

  // Subtle parallax mouse-tilt for the centerpiece portrait & display typography
  const stageX = useMotionValue(0);
  const stageY = useMotionValue(0);
  const portraitX = useSpring(useTransform(stageX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 180,
    damping: 24,
  });
  const portraitY = useSpring(useTransform(stageY, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 24,
  });
  const typoX = useSpring(useTransform(stageX, [-0.5, 0.5], [16, -16]), {
    stiffness: 140,
    damping: 26,
  });

  const isFriend = mode === "friend";

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!deskRef.current) return;
    const rect = deskRef.current.getBoundingClientRect();
    stageX.set((e.clientX - rect.left) / rect.width - 0.5);
    stageY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    stageX.set(0);
    stageY.set(0);
  };

  const triggerPlayMode = () => {
    setBounceKey((k) => k + 1);
    const pieces: ConfettiPiece[] = Array.from({ length: 16 }).map((_, idx) => ({
      id: Date.now() + idx,
      x: (Math.random() - 0.5) * 340,
      y: -90 - Math.random() * 200,
      rotate: (Math.random() - 0.5) * 200,
      label: STICKER_LABELS[idx % STICKER_LABELS.length],
      color: STICKER_COLORS[idx % STICKER_COLORS.length],
    }));
    setPlayBurst(pieces);
    setTimeout(() => setPlayBurst([]), 1300);
  };

  return (
    <section
      id="home"
      style={{
        backgroundImage: `url('${withBase("/images/hero-bg.jpg")}')`,
      }}
      className="relative min-h-screen pt-20 pb-0 flex flex-col justify-between bg-[#F5F2EB] bg-cover bg-center bg-no-repeat overflow-hidden border-b border-[#D8D2C5]"
    >
      {/* Subtle Warm Terracotta & Ivory Studio Rim Lighting (Same Color Palette) */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(217, 78, 40, 0.16) 0%, rgba(236, 231, 220, 0.42) 38%, rgba(245, 242, 235, 0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Soft Initial Warm Light Sweep on Page Load */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "-60%", opacity: 0 }}
        animate={{ x: "120%", opacity: [0, 0.45, 0] }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        style={{
          background:
            "linear-gradient(105deg, transparent 20%, rgba(245, 242, 235, 0.65) 48%, rgba(217, 78, 40, 0.1) 52%, transparent 80%)",
        }}
        className="pointer-events-none absolute inset-y-0 w-1/2 z-30"
      />

      {/* Sleek Vertical Edge Ruler / Coordinate Bar (Desktop) */}
      <motion.aside
        aria-hidden="true"
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="hidden xl:flex flex-col justify-between items-center absolute left-4 top-28 bottom-24 z-30 w-6 pointer-events-none select-none"
      >
        <span className="font-mono text-[9px] uppercase tracking-widest text-[#5E5A52] [writing-mode:vertical-rl] rotate-180">
          21.1904° N · DURG
        </span>
        <div className="flex flex-col items-center gap-2 my-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className={`block bg-[#1C1B19]/25 ${
                i % 3 === 0 ? "h-[1.5px] w-4 bg-[#D94E28]/60" : "h-[1px] w-2"
              }`}
            />
          ))}
        </div>
        <span className="font-mono text-[9px] uppercase tracking-widest text-[#5E5A52] [writing-mode:vertical-rl] rotate-180">
          81.2849° E · BHILAI
        </span>
      </motion.aside>

      {/* Subtle Left-Side Editorial Line-Art & Technical Annotations (Desktop) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 0.78, x: 0 }}
        transition={{ duration: 1.2, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex flex-col justify-between items-start pointer-events-none select-none absolute left-8 xl:left-16 top-40 bottom-28 z-10 w-44"
      >
        {/* Top-left subtle arc continuation + crosshair + technical label */}
        <div className="relative flex flex-col gap-2.5">
          <svg
            width="120"
            height="84"
            viewBox="0 0 120 84"
            fill="none"
            className="-ml-4"
          >
            <path
              d="M2 2C42 6 78 34 94 76"
              stroke="#D94E28"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <path
              d="M14 2C50 10 82 36 96 72"
              stroke="#1C1B19"
              strokeOpacity="0.14"
              strokeWidth="0.8"
              strokeDasharray="3 4"
            />
            {/* Editorial crosshair */}
            <path
              d="M94 68V80M88 74H100"
              stroke="#D94E28"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
          </svg>
          <div className="space-y-1 pl-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#D94E28]/65">
              INDEX · 01 / ARCHIVE
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#1C1B19]/45">
              WEB · BLENDER · GAME DEV
            </p>
          </div>
        </div>

        {/* Mid-left thin orange line-art + small vertical typography */}
        <div className="flex items-center gap-3 pl-2 my-auto">
          <div className="flex flex-col items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full border border-[#D94E28]/50" />
            <span className="w-[1px] h-24 bg-gradient-to-b from-[#D94E28]/45 via-[#1C1B19]/20 to-transparent" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#1C1B19]/40 [writing-mode:vertical-rl] rotate-180">
            HUMAN-CRAFTED · EDITORIAL
          </span>
        </div>

        {/* Bottom-left subtle dotted corner & technical spec */}
        <div className="space-y-2 pl-1">
          <div className="flex items-center gap-2">
            <span className="h-[1px] w-8 bg-[#D94E28]/45" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#1C1B19]/45">
              CSIT // CSVTU
            </span>
          </div>
          <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-[#5E5A52]/55">
            SYS_SCALE 1:1 · GRID 24PX
          </p>
        </div>
      </motion.div>

      {/* Subtle Right-Side Geometric Shapes, 3D Wireframe & Technical Patterns (Desktop) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 0.78, x: 0 }}
        transition={{ duration: 1.2, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex flex-col justify-between items-end pointer-events-none select-none absolute right-8 xl:right-16 top-40 bottom-28 z-10 w-48"
      >
        {/* Top-right technical label + continuing orbital arc */}
        <div className="flex flex-col items-end gap-2 text-right">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#1C1B19]/45">
              VIEWPORT // 001
            </span>
            <span className="h-1.5 w-1.5 rotate-45 border border-[#D94E28]/60" />
          </div>
          <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-[#D94E28]/55">
            TOPOLOGY · QUAD_MESH
          </span>
          <svg
            width="116"
            height="64"
            viewBox="0 0 116 64"
            fill="none"
            className="-mr-2"
          >
            <path
              d="M114 4C74 12 40 32 16 60"
              stroke="#D94E28"
              strokeOpacity="0.25"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <circle
              cx="16"
              cy="60"
              r="2.5"
              stroke="#1C1B19"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Mid-right abstract 3D isometric wireframe element */}
        <div className="my-auto flex flex-col items-end gap-2 pr-1">
          <motion.svg
            width="108"
            height="108"
            viewBox="0 0 108 108"
            fill="none"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="opacity-70"
          >
            {/* Outer subtle orbital ring */}
            <circle
              cx="54"
              cy="54"
              r="46"
              stroke="#1C1B19"
              strokeOpacity="0.14"
              strokeWidth="0.9"
              strokeDasharray="3 5"
            />
            {/* Isometric 3D wireframe cube */}
            <polygon
              points="54,18 84,35 84,71 54,88 24,71 24,35"
              stroke="#1C1B19"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <path
              d="M54 18V53M54 53L84 71M54 53L24 71M24 35L54 53L84 35"
              stroke="#D94E28"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            {/* Inner octahedron wireframe */}
            <polygon
              points="54,28 72,54 54,78 36,54"
              stroke="#1C1B19"
              strokeOpacity="0.2"
              strokeWidth="0.8"
              strokeDasharray="2 3"
            />
            {/* Axis ticks */}
            <circle cx="54" cy="53" r="2" fill="#D94E28" fillOpacity="0.55" />
          </motion.svg>
          <span className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-[#1C1B19]/40">
            FIG. WIREFRAME · 03D
          </span>
        </div>

        {/* Bottom-right micro-dot matrix + continuing arc */}
        <div className="flex flex-col items-end gap-2">
          <div className="grid grid-cols-5 gap-1.5 opacity-45">
            {Array.from({ length: 15 }).map((_, idx) => (
              <span
                key={idx}
                className={`h-1 w-1 rounded-full ${
                  idx % 4 === 0 ? "bg-[#D94E28]" : "bg-[#1C1B19]/45"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-[#5E5A52]/55">
              R3F · BLENDER PIPELINE
            </span>
            <span className="h-[1px] w-7 bg-[#1C1B19]/30" />
          </div>
        </div>
      </motion.div>

      {/* Top Editorial Status Strip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-7xl px-4 sm:px-8 xl:px-14 pt-3 relative z-20"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1B19]/20 pb-2.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#1C1B19]">
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#2E4A3E]" />
            {SITE_META.location}
          </span>
          <span className="hidden md:inline">
            {isFriend
              ? "DESK_01 // CLICK PLAY TOY · NO SLEEP"
              : "EDITORIAL PORTFOLIO · ISSUE 01 / 2026"}
          </span>
          <span className="text-[#D94E28] font-bold">
            {isFriend ? "02:00 AM STUDIO ENERGY" : "CO-FOUNDER · LEOVANTAGE"}
          </span>
        </div>
      </motion.div>

      {/* Main Layered Editorial Hero Stage */}
      <div
        ref={deskRef}
        onMouseMove={handleStageMove}
        onMouseLeave={handleStageLeave}
        className="relative mx-auto w-full max-w-7xl flex-1 px-4 sm:px-8 xl:px-14 py-6 lg:py-8 flex flex-col justify-center"
      >
        {/* LAYER 1 (z-10): Massive Overlapping Display Wordmark spanning ~90% viewport */}
        <motion.div
          style={{ x: typoX, marginLeft: "2.8vw" }}
          initial={{ opacity: 0, y: 38 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none select-none relative z-10 flex flex-col items-center justify-center text-center mt-2 lg:mt-0"
        >
          <div className="w-full flex items-baseline justify-center gap-[2vw] font-serif uppercase leading-[0.80] tracking-[-0.045em] text-[15.5vw] sm:text-[14vw] lg:text-[13vw] text-[#1C1B19]">
            <span>Nitin</span>
            <span className="italic text-[#D94E28]">Sinha</span>
          </div>
        </motion.div>

        {/* LAYER 2 (z-20): Centerpiece Cutout Portrait with Parallax & Warm Lighting */}
        <div className="relative -mt-[7vw] sm:-mt-[8vw] lg:-mt-[9.5vw] flex flex-col items-center">
          <motion.div
            key={bounceKey}
            style={{ x: portraitX, y: portraitY }}
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={
              bounceKey > 0
                ? { opacity: 1, y: [0, -14, 0], scale: 1, rotate: [0, -1.5, 1.5, 0] }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={
              bounceKey > 0
                ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                : { duration: 1.25, delay: 0.42, ease: [0.22, 1, 0.36, 1] }
            }
            className="relative z-20 flex flex-col items-center shrink-0"
          >
            {/* Friend Mode Sticker */}
            <AnimatePresence>
              {isFriend && (
                <motion.div
                  initial={{ scale: 0, rotate: -18 }}
                  animate={{ scale: 1, rotate: -7 }}
                  exit={{ scale: 0 }}
                  transition={SPRING_TACTILE}
                  className="absolute top-8 -left-4 sm:-left-10 z-30 rounded-full border border-[#1C1B19]/20 bg-[#D94E28] px-3.5 py-1 font-mono text-[10px] font-bold uppercase text-[#F5F2EB] shadow-[0_10px_24px_rgba(217,78,40,0.35)]"
                >
                  Certified Overthinker™
                </motion.div>
              )}
            </AnimatePresence>

            {/* Soft natural pedestal shadow + Warm Terracotta Rim Aura + Cutout PNG */}
            <div className="relative">
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle, rgba(217, 78, 40, 0.18) 0%, transparent 70%)",
                }}
                className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full"
              />
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(ellipse, rgba(28, 27, 25, 0.25) 0%, transparent 70%)",
                }}
                className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 h-8 w-64 rounded-full"
              />
              <img
                src={SITE_META.portraitPath}
                alt="Nitin Sinha — Co-Founder of LeoVantage Web Studio"
                className="relative z-20 h-[330px] sm:h-[410px] lg:h-[460px] w-auto object-contain select-none drop-shadow-[0_0_1.5px_rgba(255,255,255,0.95)] drop-shadow-[0_26px_42px_rgba(28,27,25,0.28)]"
              />
            </div>
          </motion.div>

          {/* Bold, Punchy Editorial Value-Prop Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30 mt-3 lg:-mt-2 text-center max-w-3xl mx-auto px-2"
          >
            <motion.h1
              key={mode + "-headline"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={SPRING_TACTILE}
              className="font-serif text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.05] tracking-tight text-[#1C1B19]"
            >
              {isFriend ? HERO_DATA.funHeadline : HERO_DATA.proHeadline}
            </motion.h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#5E5A52] max-w-xl mx-auto leading-relaxed">
              {isFriend ? HERO_DATA.funSub : HERO_DATA.proSub}
            </p>

            {/* Quick Play Mode Toy */}
            <div className="relative mt-5 inline-flex justify-center">
              <motion.button
                type="button"
                onClick={triggerPlayMode}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.94, y: 1 }}
                transition={SPRING_TACTILE}
                className="inline-flex items-center gap-2 rounded-full border border-[#D8D2C5] bg-[#ECE7DC]/90 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#1C1B19] shadow-[0_12px_28px_-6px_rgba(28,27,25,0.14)] hover:bg-[#1C1B19] hover:text-[#F5F2EB] hover:border-[#1C1B19] transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#D94E28]" />
                Play Mode Toy
              </motion.button>

              <AnimatePresence>
                {playBurst.map((piece) => (
                  <motion.span
                    key={piece.id}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                    animate={{
                      opacity: 0,
                      x: piece.x,
                      y: piece.y,
                      scale: 1.15,
                      rotate: piece.rotate,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                    style={{ backgroundColor: piece.color }}
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 z-50 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-[#F5F2EB] shadow-md"
                  >
                    {piece.label}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Strip: Kinetic Role Ticker */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
        className="border-t border-[#D8D2C5] bg-[#ECE7DC]"
      >
        <div className="overflow-hidden py-2.5 select-none">
          <div className="animate-ticker font-mono text-xs uppercase tracking-[0.2em] text-[#1C1B19]">
            {[...HERO_DATA.tickerRoles, ...HERO_DATA.tickerRoles].map((role, i) => (
              <span key={i} className="mx-6 inline-flex items-center gap-6">
                <span>{role}</span>
                <span className="text-[#D94E28]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
