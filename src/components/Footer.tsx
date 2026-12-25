"use client";

import React from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import {
  LAB_PROJECTS,
  NAV_ITEMS,
  SITE_META,
  WEB_PROJECTS_DATA,
} from "@/data/portfolioData";

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-[#161513] text-[#F5F2EB] border-t border-[#35322D]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        {/* Top Editorial Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#35322D]">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5">
            <div>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#home");
                }}
                className="inline-flex items-center gap-2.5 group"
              >
                <span className="text-[#D94E28] text-lg" aria-hidden="true">
                  ✦
                </span>
                <span className="font-serif text-4xl tracking-tight text-[#F5F2EB] group-hover:text-[#D94E28] transition-colors">
                  {SITE_META.wordmark}
                </span>
              </a>

              <p className="mt-4 text-base sm:text-lg text-[#F5F2EB]/75 max-w-sm leading-relaxed">
                {SITE_META.role} · {SITE_META.college}. Crafting editorial
                websites, mobile apps, and real-time 3D experiences.
              </p>
            </div>

            <div className="font-mono text-xs uppercase tracking-widest text-[#F5F2EB]/55">
              {SITE_META.location} · {SITE_META.coordinates}
            </div>
          </div>

          {/* Col 2: Navigation + 3D Models */}
          <div className="lg:col-span-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D94E28] font-bold">
              Navigation
            </span>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="font-mono text-sm uppercase tracking-wider text-[#F5F2EB]/80 hover:text-[#D94E28] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Projects + 3D Models */}
          <div className="lg:col-span-3 space-y-7">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#D94E28] font-bold">
                Web & App Projects
              </span>
              <ul className="mt-3.5 space-y-2">
                {WEB_PROJECTS_DATA.map((proj) => (
                  <li key={proj.id}>
                    <a
                      href="#projects"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#projects");
                      }}
                      className="flex items-center gap-2 text-sm text-[#F5F2EB]/80 hover:text-[#D94E28] transition-colors"
                    >
                      <span className="font-mono text-xs text-[#D94E28]">
                        {proj.number}
                      </span>
                      <span className="truncate">{proj.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#D94E28] font-bold">
                3D Models
              </span>
              <ul className="mt-3.5 space-y-2">
                {LAB_PROJECTS.map((lab, idx) => (
                  <li key={lab.id}>
                    <a
                      href="#lab"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#lab");
                      }}
                      className="flex items-center gap-2 text-sm text-[#F5F2EB]/80 hover:text-[#D94E28] transition-colors"
                    >
                      <span className="font-mono text-xs text-[#D94E28]">
                        0{idx + 1}
                      </span>
                      <span className="truncate">{lab.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 4: Connect & Back to Top */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#D94E28] font-bold">
                Connect
              </span>
              <div className="mt-4 space-y-3">
                <a
                  href={SITE_META.agencyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#35322D] bg-[#23211E] px-4 py-3 font-mono text-sm text-[#F5F2EB] hover:border-[#D94E28] transition-colors"
                >
                  <span className="truncate">{SITE_META.agencyDomain}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D94E28]" />
                </a>
                <a
                  href={SITE_META.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#35322D] bg-[#23211E] px-4 py-3 font-mono text-sm text-[#F5F2EB] hover:border-[#D94E28] transition-colors"
                >
                  <span className="truncate">{SITE_META.instagramHandle}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D94E28]" />
                </a>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="flex items-center justify-between rounded-xl border border-[#35322D] bg-[#23211E] px-4 py-3 font-mono text-sm text-[#F5F2EB] hover:border-[#D94E28] transition-colors"
                >
                  <span className="truncate">{SITE_META.email}</span>
                  <Mail className="h-4 w-4 shrink-0 text-[#D94E28]" />
                </a>
              </div>
            </div>

            <div className="flex lg:justify-end">
              <button
                type="button"
                onClick={() => scrollTo("#home")}
                className="inline-flex items-center gap-2 rounded-full border border-[#35322D] bg-[#23211E] px-5 py-2.5 font-mono text-xs uppercase tracking-wider font-semibold text-[#F5F2EB] hover:bg-[#D94E28] hover:border-[#D94E28] transition-colors cursor-pointer"
              >
                Back to Top <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#F5F2EB]/60">
          <span>
            © 2026 {SITE_META.name} · {SITE_META.college}
          </span>
          <span>
            Crafted with editorial warmth ·{" "}
            <a
              href={SITE_META.agencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F2EB] underline decoration-[#D94E28] underline-offset-4 hover:text-[#D94E28]"
            >
              {SITE_META.agencyDomain}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
