"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { LEOVANTAGE_DATA, SITE_META } from "@/data/portfolioData";
import { usePortfolioMode } from "@/context/ModeContext";

const SPRING_CARD = { type: "spring" as const, stiffness: 260, damping: 22 };

function InteractiveAgencyCard({
  proj,
  index,
}: {
  proj: (typeof LEOVANTAGE_DATA.builtProjects)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 280,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 280,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mx.set(nx - 0.5);
    my.set(ny - 0.5);
    setSpot({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 28, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      whileHover={{ y: -8, scale: 1.015 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-[#35322D] bg-[#23211E] p-6 hover:border-[#B8F83B]/65 transition-colors duration-300"
    >
      {/* Dynamic Cursor-Tracking Spotlight Glow */}
      <div
        aria-hidden="true"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(184, 248, 59, 0.14), rgba(184, 248, 59, 0.04) 45%, transparent 75%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      {/* Sweeping Top Accent Line on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#B8F83B]/40 via-[#B8F83B] to-[#B8F83B]/40 group-hover:w-full transition-all duration-500 ease-out"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-5">
          <motion.span
            whileHover={{ rotate: -6, scale: 1.08 }}
            transition={SPRING_CARD}
            className="font-serif text-3xl text-[#B8F83B] inline-block"
          >
            {proj.number}.
          </motion.span>
          <span className="rounded-full border border-[#35322D] bg-[#161513] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F5F2EB]/75 group-hover:border-[#B8F83B]/45 transition-colors">
            {proj.tag}
          </span>
        </div>

        <h4 className="font-serif text-2xl sm:text-3xl text-[#F5F2EB] leading-snug group-hover:text-[#B8F83B] transition-colors">
          {proj.title}
        </h4>

        <p className="mt-3 text-sm sm:text-base text-[#F5F2EB]/75 leading-relaxed">
          {proj.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-[#35322D] flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {proj.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#35322D] bg-[#161513] px-2.5 py-0.5 font-mono text-[11px] text-[#F5F2EB]/85"
            >
              {tech}
            </span>
          ))}
        </div>
        <a
          href={SITE_META.agencyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${proj.title} on LeoVantage`}
          className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#35322D] bg-[#161513] text-[#F5F2EB] group-hover:border-[#B8F83B] group-hover:bg-[#B8F83B] group-hover:text-[#161513] group-hover:rotate-12 transition-all duration-300"
        >
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  );
}

export function LeoVantageShowcase() {
  const { mode } = usePortfolioMode();
  const isFriend = mode === "friend";
  const sectionRef = useRef<HTMLElement>(null);
  const gridRevealRef = useRef<HTMLDivElement>(null);
  const heroPanelRef = useRef<HTMLDivElement>(null);
  const [heroSpot, setHeroSpot] = useState({ x: 50, y: 50, active: false });

  const handleSectionMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current || !gridRevealRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    gridRevealRef.current.style.opacity = "1";
    gridRevealRef.current.style.maskImage = `radial-gradient(280px circle at ${x}px ${y}px, black 0%, transparent 100%)`;
    gridRevealRef.current.style.webkitMaskImage = `radial-gradient(280px circle at ${x}px ${y}px, black 0%, transparent 100%)`;
  };

  const handleSectionLeave = () => {
    if (gridRevealRef.current) {
      gridRevealRef.current.style.opacity = "0";
    }
  };

  const handleHeroMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroPanelRef.current) return;
    const rect = heroPanelRef.current.getBoundingClientRect();
    setHeroSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="leovantage"
      onMouseMove={handleSectionMove}
      onMouseLeave={handleSectionLeave}
      className="relative overflow-hidden py-20 sm:py-28 bg-[#12110F] text-[#F5F2EB] border-b border-[#35322D]"
    >
      {/* Layer 1A: Delicate 48px x 48px Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(245, 242, 235, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(245, 242, 235, 0.045) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Layer 1B: Soft Cursor-Revealed LeoVantage Green Grid Lines */}
      <div
        ref={gridRevealRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(184, 248, 59, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(184, 248, 59, 0.14) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
      />

      {/* Layer 2: Ultra-Subtle Hollow Background Marquee (45s linear loop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-12 z-0 overflow-hidden"
      >
        <div className="animate-ticker-slow font-serif uppercase text-[10vw] sm:text-[8.5vw] leading-none tracking-tight whitespace-nowrap">
          {[0, 1].map((idx) => (
            <span
              key={idx}
              style={{
                WebkitTextStroke: "1px rgba(245, 242, 235, 0.055)",
                color: "transparent",
              }}
              className="mx-6"
            >
              LEOVANTAGE • WEB STUDIO • DIGITAL CRAFT •
            </span>
          ))}
        </div>
      </div>

      {/* Layer 3: Lightweight Analog Film Grain Overlay */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "160px 160px",
        }}
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Company Intro + Co-Founder Role (Short & Crisp) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[2rem] border border-[#35322D] bg-[#23211E] overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#35322D]">
            {/* Left: Logo + Short Agency Bio + Co-Founder Identity + Cursor Spotlight */}
            <div
              ref={heroPanelRef}
              onMouseMove={handleHeroMove}
              onMouseLeave={() => setHeroSpot((s) => ({ ...s, active: false }))}
              className="relative overflow-hidden lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between gap-6"
            >
              {/* Subtle Cursor-Tracking LeoVantage Studio Glow */}
              <div
                aria-hidden="true"
                style={{
                  opacity: heroSpot.active ? 1 : 0,
                  background: `radial-gradient(380px circle at ${heroSpot.x}% ${heroSpot.y}%, rgba(184, 248, 59, 0.12), rgba(184, 248, 59, 0.03) 45%, transparent 75%)`,
                }}
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              />

              <div className="relative z-10">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#B8F83B]/40 bg-[#161513] px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-[#F5F2EB]">
                    <span className="h-2 w-2 rounded-full bg-[#B8F83B] animate-pulse" />
                    {LEOVANTAGE_DATA.roleBadge}
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <motion.div
                    whileHover={{ rotate: -6, scale: 1.08 }}
                    transition={SPRING_CARD}
                    style={{ width: "48px", height: "48px", flexShrink: 0 }}
                    className="overflow-hidden rounded-xl border border-[#B8F83B]/45 bg-[#0A1026] p-1 shadow-md cursor-pointer"
                  >
                    <img
                      src={LEOVANTAGE_DATA.logo}
                      alt="LeoVantage Web Studio Logo"
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      className="rounded-lg"
                    />
                  </motion.div>
                  <h2 className="font-serif text-5xl sm:text-6xl text-[#F5F2EB] leading-[1.02] tracking-tight">
                    {LEOVANTAGE_DATA.name}
                  </h2>
                </div>
                <p className="mt-2.5 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#B8F83B]/85">
                  {LEOVANTAGE_DATA.tagline}
                </p>
              </div>

              <p className="relative z-10 text-lg sm:text-xl text-[#F5F2EB]/85 leading-relaxed max-w-2xl">
                {isFriend ? LEOVANTAGE_DATA.shortBioFun : LEOVANTAGE_DATA.shortBioPro}
              </p>

              <div className="relative z-10 pt-1 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_META.agencyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#B8F83B] px-6 py-3 font-mono text-xs sm:text-sm uppercase tracking-wider font-bold text-[#12110F] shadow-[4px_4px_0px_#F5F2EB] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#FFFFFF] transition-all"
                >
                  Visit LeoVantage <ArrowUpRight className="h-4 w-4" />
                </a>

                <span className="font-mono text-xs uppercase tracking-widest text-[#F5F2EB]/50">
                  Plan → Design → Build → Launch
                </span>
              </div>
            </div>

            {/* Right: Cream Contrast Role Summary with Interactive Hover Rows */}
            <div className="lg:col-span-5 bg-[#F5F2EB] text-[#1C1B19] p-8 sm:p-12 flex flex-col justify-center gap-6 border-t lg:border-t-0 lg:border-l border-[#35322D]">
              <span className="font-mono text-sm uppercase tracking-widest text-[#2E4A3E] font-semibold">
                My Role at the Company
              </span>
              <div className="space-y-4">
                {LEOVANTAGE_DATA.highlights.map((item, idx) => {
                  const isWebsite = item.label.toLowerCase() === "website";
                  return (
                    <motion.div
                      key={item.label}
                      whileHover={{ x: 6 }}
                      transition={SPRING_CARD}
                      className="group relative border-b border-[#D8D2C5] pb-4 pl-3 last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1 bottom-4 w-[2px] bg-[#2E4A3E] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-200"
                      />
                      <span className="font-mono text-xs uppercase tracking-wider text-[#2E4A3E] font-bold">
                        0{idx + 1} · {item.label}
                      </span>
                      {isWebsite ? (
                        <a
                          href={SITE_META.agencyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 flex items-center justify-between font-serif text-2xl sm:text-3xl text-[#1C1B19] group-hover:text-[#2E4A3E] transition-colors"
                        >
                          <span>{item.value}</span>
                          <ArrowUpRight className="h-5 w-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </a>
                      ) : (
                        <p className="mt-1 font-serif text-2xl sm:text-3xl text-[#1C1B19]">
                          {item.value}
                        </p>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom: Interactive 3D-Tilt & Spotlight Build Cards */}
          <div className="p-8 sm:p-12 bg-[#1B1917]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#B8F83B]">
                  <Layers className="h-4 w-4" /> Built by Me for LeoVantage
                </span>
                <h3 className="mt-1.5 font-serif text-3xl sm:text-4xl text-[#F5F2EB]">
                  Work & Systems I Crafted for the Agency
                </h3>
              </div>
              <span className="font-mono text-xs text-[#F5F2EB]/60">
                {LEOVANTAGE_DATA.builtProjects.length} Featured Builds
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {LEOVANTAGE_DATA.builtProjects.map((proj, idx) => (
                <InteractiveAgencyCard key={proj.id} proj={proj} index={idx} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
