"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Box, Eye, Grid, Layers, Maximize2, RotateCw, X } from "lucide-react";
import { LAB_MODELS, LAB_PROJECTS, type LabModel, type LabProject } from "@/data/portfolioData";
import { usePortfolioMode } from "@/context/ModeContext";

const LabViewerCanvas = dynamic(
  () => import("@/components/LabViewerCanvas").then((m) => m.LabViewerCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full flex items-center justify-center font-mono text-xs uppercase tracking-widest text-[#5E5A52]">
        Initializing Studio...
      </div>
    ),
  }
);

function LabProjectRow({
  project,
  model,
  index,
  isFriend,
}: {
  project: LabProject;
  model: LabModel;
  index: number;
  isFriend: boolean;
}) {
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isReversed = index % 2 === 1;

  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isFullscreen]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
      {/* Project Details (Matching 6-col 50/50 ratio with generous internal spacing) */}
      <article
        className={`lg:col-span-6 ${
          isReversed ? "lg:order-2" : "lg:order-1"
        } flex flex-col justify-between rounded-3xl border border-[#1C1B19] bg-[#ECE7DC]/65 p-8 sm:p-10 shadow-[0_14px_34px_-10px_rgba(28,27,25,0.1)]`}
      >
        <div>
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest mb-5">
            <span className="text-[#D94E28] flex items-center gap-2 font-semibold">
              <Layers className="h-4 w-4" />
              0{index + 1} · {project.tag}
            </span>
            <span className="text-[#5E5A52]">{project.year}</span>
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl text-[#1C1B19] leading-tight">
            {project.title}
          </h3>

          <p className="mt-4 text-base sm:text-lg text-[#5E5A52] leading-relaxed">
            {isFriend ? project.funSummary : project.proSummary}
          </p>

          {/* 3D Model Specs */}
          <div className="mt-7 rounded-2xl border border-[#D8D2C5] bg-[#F5F2EB]/80 p-5 space-y-2.5 font-mono text-xs sm:text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#5E5A52] uppercase">3D Asset</span>
              <span className="text-[#1C1B19] font-semibold">{model.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#5E5A52] uppercase">Topology</span>
              <span className="text-[#1C1B19]">{model.polyCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#5E5A52] uppercase">Pipeline</span>
              <span className="text-[#1C1B19]">{model.renderEngine}</span>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#D8D2C5] bg-[#F5F2EB] px-3.5 py-1.5 font-mono text-xs text-[#1C1B19]"
            >
              {tech}
            </span>
          ))}
        </div>
      </article>

      {/* Single Persistent Canvas Container (Switches to Fullscreen with 0ms delay) */}
      <div
        className={`lg:col-span-6 ${
          isReversed ? "lg:order-1" : "lg:order-2"
        } flex flex-col justify-center`}
      >
        <div
          onWheel={isFullscreen ? (e) => e.stopPropagation() : undefined}
          style={
            isFullscreen
              ? { zIndex: 99999, backgroundColor: "#F5F2EB" }
              : undefined
          }
          className={
            isFullscreen
              ? "fixed inset-0 flex flex-col"
              : "flex flex-col items-center justify-center"
          }
        >
          {/* Fullscreen Top Bar */}
          {isFullscreen && (
            <div className="flex items-center justify-between gap-4 border-b border-[#D8D2C5] bg-[#F5F2EB] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D94E28]">
                  0{index + 1} · {project.tag}
                </span>
                <span className="hidden sm:inline text-[#D8D2C5]">|</span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-[#1C1B19] bg-[#1C1B19] px-4 py-1.5 font-mono text-xs uppercase tracking-wider font-semibold text-[#F5F2EB] hover:bg-[#D94E28] hover:border-[#D94E28] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" /> Close
              </button>
            </div>
          )}

          {/* Persistent 3D Canvas (Never unmounts when toggling Zoom!) */}
          <div
            className={
              isFullscreen
                ? "relative flex-1 w-full overflow-hidden"
                : "relative h-[380px] sm:h-[430px] w-full overflow-hidden"
            }
          >
            {/* Soft Grounded Horizon Fade + Ultra-Subtle Behind-the-Model Watermark */}
            {!isFullscreen && (
              <>
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 58%, rgba(255, 252, 245, 0.7) 0%, transparent 65%)",
                  }}
                  className="pointer-events-none absolute inset-0 z-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center"
                >
                  <span
                    style={{ opacity: 0.035 }}
                    className="font-serif uppercase text-[5.5rem] sm:text-[7.5rem] tracking-[0.22em] text-[#1C1B19] whitespace-nowrap"
                  >
                    {index === 0 ? "RTR // 01" : "3D LAB"}
                  </span>
                </div>
              </>
            )}

            <div className="relative z-10 h-full w-full">
              <LabViewerCanvas
                model={model}
                wireframe={wireframe}
                autoRotate={autoRotate}
                allowScrollZoom={isFullscreen}
              />
            </div>
          </div>

          {/* Control Bar (Inline below model OR Bottom of Fullscreen) */}
          <div
            className={
              isFullscreen
                ? "flex justify-center border-t border-[#D8D2C5] bg-[#F5F2EB] py-4 px-4"
                : "mt-3 flex justify-center"
            }
          >
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1B19]/20 bg-[#ECE7DC]/90 backdrop-blur-sm px-3 py-1.5 shadow-[0_8px_24px_-6px_rgba(28,27,25,0.12)]">
              <button
                type="button"
                onClick={() => setWireframe((w) => !w)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                  wireframe
                    ? "bg-[#D94E28] text-[#F5F2EB]"
                    : "bg-[#1C1B19] text-[#F5F2EB]"
                }`}
              >
                {wireframe ? (
                  <>
                    <Grid className="h-3.5 w-3.5" /> Wireframe
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" /> Solid
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((r) => !r)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                  autoRotate
                    ? "bg-[#1C1B19]/10 text-[#1C1B19]"
                    : "text-[#5E5A52] hover:bg-[#1C1B19]/5"
                }`}
              >
                <RotateCw
                  className={`h-3.5 w-3.5 ${autoRotate ? "text-[#D94E28]" : ""}`}
                />
                Auto-Rotate
              </button>

              {!isFullscreen ? (
                <>
                  <span
                    className="h-4 w-[1px] bg-[#1C1B19]/15 mx-0.5"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs uppercase tracking-wider font-semibold text-[#1C1B19] hover:bg-[#D94E28] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Zoom
                  </button>
                </>
              ) : (
                <span className="hidden sm:inline-block font-mono text-xs text-[#5E5A52] px-2">
                  Drag to rotate · Scroll to zoom · Esc to close
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ThreeDLab() {
  const { mode } = usePortfolioMode();
  const isFriend = mode === "friend";

  return (
    <section
      id="lab"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#F5F2EB] text-[#1C1B19] border-b border-[#D8D2C5]"
    >
      {/* Delicate 40px x 40px CAD Drafting Grid with Soft Radial Edge Fade */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(28, 27, 25, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(28, 27, 25, 0.045) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 80% 75% at 50% 50%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 50%, black 35%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div
          style={{ paddingBottom: "0.75rem", marginBottom: "2.5rem" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-[#D94E28] font-semibold">
              <Box className="h-4 w-4" /> 3D Modeling & Game Dev Lab
            </span>
            <h2 className="mt-2 font-serif text-5xl sm:text-6xl text-[#1C1B19] tracking-tight">
              {isFriend
                ? "Blender Renders & 3D Car Experiments."
                : "Real-Time 3D & Game Prototyping."}
            </h2>
          </div>
          <p className="font-mono text-sm sm:text-base text-[#5E5A52] max-w-sm">
            Every project paired with its live interactive 3D viewport — click Zoom to inspect in full screen.
          </p>
        </div>

        {/* All Projects Visible with Their Own 3D Models */}
        <div className="flex flex-col gap-16 lg:gap-24">
          {LAB_PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              style={{ paddingBottom: idx < LAB_PROJECTS.length - 1 ? "4.5rem" : "0" }}
            >
              <LabProjectRow
                project={project}
                model={LAB_MODELS[idx] ?? LAB_MODELS[0]}
                index={idx}
                isFriend={isFriend}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
