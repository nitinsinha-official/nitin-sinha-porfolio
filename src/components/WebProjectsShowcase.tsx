"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  FileText,
  Globe,
  Maximize2,
  Smartphone,
  X,
} from "lucide-react";
import {
  WEB_PROJECT_CATEGORIES,
  WEB_PROJECTS_DATA,
  type WebProjectCategory,
  type WebProjectItem,
} from "@/data/portfolioData";
import { usePortfolioMode } from "@/context/ModeContext";

const SPRING_LAYOUT = { type: "spring" as const, stiffness: 260, damping: 24 };

export function WebProjectsShowcase() {
  const { mode } = usePortfolioMode();
  const [selectedCategory, setSelectedCategory] =
    useState<WebProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<WebProjectItem | null>(null);
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const isFriend = mode === "friend";
  const filteredProjects =
    selectedCategory === "All"
      ? WEB_PROJECTS_DATA
      : WEB_PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject && !zoomedImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomedImage) {
          setZoomedImage(null);
        } else {
          setActiveProject(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject, zoomedImage]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[#ECE7DC] text-[#1C1B19] border-b border-[#D8D2C5]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-[#D94E28] font-semibold">
              <Code2 className="h-4 w-4" /> Shipped Digital Products · Web & Apps
            </span>
            <h2 className="mt-2 font-serif text-5xl sm:text-6xl text-[#1C1B19] tracking-tight">
              {isFriend
                ? "Websites & Apps I Shipped."
                : "Websites & Applications Built."}
            </h2>
          </div>

          <p className="font-mono text-sm sm:text-base text-[#5E5A52] max-w-sm">
            {isFriend
              ? "Real websites and mobile apps built with my tech stack at LeoVantage."
              : "Production websites, UI systems, and cross-platform mobile apps engineered at LeoVantage."}
          </p>
        </div>

        {/* Category Filter Pills (Matching SkillsMatrix Style) */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {WEB_PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative z-10 rounded-full border px-5 py-2 font-mono text-sm uppercase tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#1C1B19] text-[#F5F2EB] font-semibold"
                    : "border-[#D8D2C5] bg-[#F5F2EB] text-[#1C1B19] hover:border-[#D94E28]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="web-project-filter-pill"
                    transition={SPRING_LAYOUT}
                    className="absolute inset-0 -z-10 rounded-full bg-[#1C1B19]"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* 2-Column Editorial Project Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isApp = project.category === "Mobile Apps";
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={SPRING_LAYOUT}
                  whileHover={{ y: -5 }}
                  className="group flex flex-col justify-between rounded-3xl border border-[#1C1B19] bg-[#F5F2EB] overflow-hidden shadow-[0_14px_34px_-12px_rgba(28,27,25,0.1)] hover:shadow-[0_22px_48px_-12px_rgba(28,27,25,0.18)] transition-shadow"
                >
                  {/* Visual Preview Slot (Cleanly framed without cropping edges) */}
                  <div
                    style={
                      project.image && project.previewBg
                        ? { backgroundColor: project.previewBg }
                        : undefined
                    }
                    className={`relative aspect-[16/9] w-full overflow-hidden border-b border-[#D8D2C5] ${
                      project.image ? "bg-[#0F42A3]" : "bg-[#161513]"
                    }`}
                  >
                    {project.image ? (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedImage({
                            src: project.image!,
                            title: project.title,
                          })
                        }
                        aria-label={`Zoom ${project.title} preview`}
                        className="relative h-full w-full block cursor-zoom-in focus:outline-none"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                            project.imageFit === "cover"
                              ? "object-cover object-top"
                              : "object-contain object-center"
                          }`}
                        />
                        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#161513]/85 border border-[#F5F2EB]/20 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F5F2EB] opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="h-3 w-3 text-[#D94E28]" />
                          Zoom
                        </span>
                      </button>
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between p-6 text-[#F5F2EB]">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#35322D] bg-[#23211E] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F5F2EB]/80">
                            {isApp ? (
                              <Smartphone className="h-3.5 w-3.5 text-[#D94E28]" />
                            ) : (
                              <Globe className="h-3.5 w-3.5 text-[#D94E28]" />
                            )}
                            {project.category}
                          </span>
                          <span className="font-mono text-xs text-[#F5F2EB]/50">
                            {project.year}
                          </span>
                        </div>

                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <span className="font-mono text-[11px] uppercase tracking-widest text-[#D94E28]">
                              {project.client}
                            </span>
                            <p className="mt-1 font-serif text-4xl sm:text-5xl text-[#F5F2EB]/90 leading-none">
                              {project.number}.
                            </p>
                          </div>
                          <span className="rounded-full border border-[#2E4A3E] bg-[#2E4A3E]/30 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#9BB8A8]">
                            ● {project.status}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2 font-mono text-xs uppercase tracking-wider text-[#5E5A52]">
                        <span>
                          {project.number} · {project.client}
                        </span>
                        <span className="text-[#2E4A3E] font-semibold">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-serif text-3xl sm:text-4xl text-[#1C1B19] leading-tight">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-base sm:text-lg text-[#5E5A52] leading-relaxed">
                        {isFriend ? project.funSummary : project.proSummary}
                      </p>

                      {/* Key Engineering Highlights */}
                      <ul className="mt-5 space-y-2 border-t border-[#D8D2C5] pt-4">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm sm:text-base text-[#1C1B19]/85"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 mt-1 text-[#D94E28]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer: Tech Stack + More Details & View Website Buttons */}
                    <div className="mt-6 pt-4 border-t border-[#D8D2C5] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#D8D2C5] bg-[#ECE7DC] px-2.5 py-1 font-mono text-xs text-[#1C1B19]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1B19] bg-transparent px-4 py-2 font-mono text-xs uppercase tracking-wider font-semibold text-[#1C1B19] hover:bg-[#ECE7DC] transition-colors cursor-pointer"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          More Details
                        </button>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1B19] px-4 py-2 font-mono text-xs uppercase tracking-wider font-semibold text-[#F5F2EB] hover:bg-[#D94E28] transition-colors"
                        >
                          View Website <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      {activeProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} Details`}
            onWheel={(e) => e.stopPropagation()}
            style={{ zIndex: 99999 }}
            className="fixed inset-0 flex items-center justify-center bg-[#161513]/75 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => setActiveProject(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{ maxWidth: "1120px" }}
              className="relative w-full max-h-[92vh] overflow-y-auto rounded-3xl border border-[#1C1B19] bg-[#F5F2EB] p-7 sm:p-12 text-[#1C1B19] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#D8D2C5] pb-5">
                <div>
                  <span className="font-mono text-sm uppercase tracking-widest text-[#D94E28] font-bold">
                    {activeProject.number} · {activeProject.category} · {activeProject.year}
                  </span>
                  <h3 className="mt-1.5 font-serif text-4xl sm:text-5xl text-[#1C1B19]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-sm text-[#5E5A52]">
                    {activeProject.client} · {activeProject.status}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1C1B19] bg-[#ECE7DC] text-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {activeProject.image && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-[#D8D2C5]">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full max-h-72 object-cover object-top"
                  />
                </div>
              )}

              <div className="mt-6 space-y-6">
                {/* Case Study Meta Grid */}
                {activeProject.caseStudy && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-[#D8D2C5] bg-[#ECE7DC]/70 p-5 font-mono text-sm sm:text-base">
                    <div>
                      <span className="block text-xs uppercase text-[#5E5A52]">Role</span>
                      <span className="font-semibold text-[#1C1B19]">{activeProject.caseStudy.role}</span>
                    </div>
                    <div>
                      <span className="block text-xs uppercase text-[#5E5A52]">Timeline</span>
                      <span className="font-semibold text-[#1C1B19]">{activeProject.caseStudy.timeline}</span>
                    </div>
                    <div>
                      <span className="block text-xs uppercase text-[#5E5A52]">Location</span>
                      <span className="font-semibold text-[#1C1B19]">{activeProject.caseStudy.location}</span>
                    </div>
                  </div>
                )}

                <div>
                  <h4
                    style={{ fontFamily: "var(--font-dosis), system-ui, sans-serif" }}
                    className="font-mono text-sm uppercase tracking-widest text-[#5E5A52] font-bold"
                  >
                    Project Overview
                  </h4>
                  <p className="mt-2 text-lg sm:text-xl text-[#1C1B19]/90 leading-relaxed">
                    {isFriend ? activeProject.funSummary : activeProject.proSummary}
                  </p>
                </div>

                {/* Rich Case Study Sections (Problem / Solution / Architecture / Deep Dives / Deliverables) */}
                {activeProject.caseStudy ? (
                  <>
                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-4">
                      {activeProject.caseStudy.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl border border-[#D8D2C5] bg-[#ECE7DC]/60 p-4 text-center"
                        >
                          <p className="font-sans font-bold text-3xl sm:text-4xl text-[#D94E28]">{m.value}</p>
                          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#5E5A52]">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Architecture Pills */}
                    <div>
                      <h4
                        style={{ fontFamily: "var(--font-dosis), system-ui, sans-serif" }}
                        className="font-mono text-sm uppercase tracking-widest text-[#5E5A52] font-bold"
                      >
                        Ecosystem Architecture
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {activeProject.caseStudy.architecture.map((part) => (
                          <span
                            key={part}
                            className="rounded-full border border-[#1C1B19]/25 bg-[#ECE7DC] px-4 py-1.5 font-mono text-sm font-semibold text-[#1C1B19]"
                          >
                            {part}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Problem & Solution */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="rounded-2xl border border-[#D8D2C5] bg-[#ECE7DC]/55 p-5">
                        <h4
                          style={{ fontFamily: "var(--font-dosis), system-ui, sans-serif" }}
                          className="font-mono text-sm uppercase tracking-widest text-[#D94E28] font-bold"
                        >
                          The Problem
                        </h4>
                        <p className="mt-2.5 text-base sm:text-lg text-[#1C1B19]/90 leading-relaxed">
                          {activeProject.caseStudy.problem}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-[#2E4A3E]/35 bg-[#2E4A3E]/10 p-5">
                        <h4
                          style={{ fontFamily: "var(--font-dosis), system-ui, sans-serif" }}
                          className="font-mono text-sm uppercase tracking-widest text-[#2E4A3E] font-bold"
                        >
                          The Solution
                        </h4>
                        <p className="mt-2.5 text-base sm:text-lg text-[#1C1B19]/90 leading-relaxed">
                          {activeProject.caseStudy.solution}
                        </p>
                      </div>
                    </div>

                    {/* Engineering Deep Dives */}
                    <div>
                      <h4
                        style={{ fontFamily: "var(--font-dosis), system-ui, sans-serif" }}
                        className="font-mono text-sm uppercase tracking-widest text-[#5E5A52] font-bold"
                      >
                        Engineering Deep Dive
                      </h4>
                      <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-5">
                        {activeProject.caseStudy.deepDives.map((dive) => (
                          <div
                            key={dive.number}
                            className="rounded-2xl border border-[#D8D2C5] bg-[#ECE7DC]/45 p-5"
                          >
                            <p className="font-sans font-bold text-xl sm:text-2xl text-[#1C1B19]">
                              <span className="font-mono text-sm text-[#D94E28] mr-2">
                                {dive.number}
                              </span>
                              {dive.title}
                            </p>
                            <p className="mt-2.5 text-sm sm:text-base text-[#5E5A52] leading-relaxed">
                              <strong className="text-[#1C1B19]">Challenge:</strong> {dive.challenge}
                            </p>
                            <p className="mt-1.5 text-sm sm:text-base text-[#5E5A52] leading-relaxed">
                              <strong className="text-[#1C1B19]">Solution:</strong> {dive.solution}
                            </p>
                            <p className="mt-1.5 text-sm sm:text-base text-[#2E4A3E] font-medium leading-relaxed">
                              <strong>Impact:</strong> {dive.impact}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <h4
                        style={{ fontFamily: "var(--font-dosis), system-ui, sans-serif" }}
                        className="font-mono text-sm uppercase tracking-widest text-[#5E5A52] font-bold"
                      >
                        Scope & Deliverables
                      </h4>
                      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {activeProject.caseStudy.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-[#1C1B19]"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 mt-1 text-[#2E4A3E]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <div>
                    <h4
                      style={{ fontFamily: "var(--font-dosis), system-ui, sans-serif" }}
                      className="font-mono text-sm uppercase tracking-widest text-[#5E5A52] font-bold"
                    >
                      What I Engineered
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {activeProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-base sm:text-lg text-[#1C1B19]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 mt-1 text-[#D94E28]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4
                    style={{ fontFamily: "var(--font-dosis), system-ui, sans-serif" }}
                    className="font-mono text-sm uppercase tracking-widest text-[#5E5A52] font-bold"
                  >
                    Tech Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#D8D2C5] bg-[#ECE7DC] px-3 py-1 font-mono text-xs text-[#1C1B19]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#D8D2C5] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full border border-[#D8D2C5] px-5 py-2 font-mono text-xs uppercase tracking-wider text-[#5E5A52] hover:border-[#1C1B19] hover:text-[#1C1B19] transition-colors cursor-pointer"
                >
                  Close
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  {activeProject.caseStudy?.extraLinks?.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1B19] bg-[#ECE7DC] px-4 py-2 font-mono text-xs uppercase tracking-wider font-semibold text-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#F5F2EB] transition-colors"
                    >
                      {link.label} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1C1B19] px-6 py-2.5 font-mono text-xs uppercase tracking-wider font-semibold text-[#F5F2EB] hover:bg-[#D94E28] transition-colors"
                  >
                    View Website <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
      {/* Thumbnail Zoom Lightbox */}
      {zoomedImage &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${zoomedImage.title} Preview`}
            onWheel={(e) => e.stopPropagation()}
            style={{ zIndex: 100000 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 flex flex-col items-center justify-center bg-[#161513]/92 backdrop-blur-md p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl flex items-center justify-between gap-4 mb-4"
            >
              <span className="font-serif text-2xl sm:text-3xl text-[#F5F2EB]">
                {zoomedImage.title}
              </span>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F2EB]/25 bg-[#23211E] px-4 py-1.5 font-mono text-xs uppercase tracking-wider font-semibold text-[#F5F2EB] hover:bg-[#D94E28] hover:border-[#D94E28] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" /> Close
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full flex items-center justify-center"
            >
              <img
                src={zoomedImage.src}
                alt={zoomedImage.title}
                className="max-h-[82vh] w-auto max-w-full rounded-2xl border border-[#F5F2EB]/15 shadow-2xl object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
