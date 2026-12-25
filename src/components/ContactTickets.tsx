"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { LEOVANTAGE_DATA, SITE_META } from "@/data/portfolioData";
import { usePortfolioMode } from "@/context/ModeContext";

const SPRING_SNAPPY = { type: "spring" as const, stiffness: 260, damping: 24 };

export function ContactTickets() {
  const { mode } = usePortfolioMode();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
  }>({});
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const isFriend = mode === "friend";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Silent bot trap
    if (honeypot.trim().length > 0) return;

    const nextErrors: typeof errors = {};
    const cleanName = formState.name.trim();
    const cleanEmail = formState.email.trim();
    const phoneDigits = formState.phone.replace(/\D/g, "");
    const cleanMessage = formState.message.trim();

    if (cleanName.length < 2 || !/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
      nextErrors.name = "Enter a valid full name (letters only, min 2 chars).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(cleanEmail)) {
      nextErrors.email = "Enter a valid email (e.g. name@gmail.com).";
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = "Enter a valid 10–15 digit phone number.";
    }

    if (cleanMessage.length < 10 || /<[^>]*script/i.test(cleanMessage)) {
      nextErrors.message = "Please write at least 10 characters (no HTML/scripts).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const whatsappText = [
      `Hi Nitin! New message from your portfolio:`,
      ``,
      `*Name:* ${cleanName}`,
      `*Email:* ${cleanEmail}`,
      `*Phone:* ${formState.phone.trim()}`,
      `*Message:* ${cleanMessage}`,
    ].join("\n");

    const waUrl = `https://wa.me/916265946072?text=${encodeURIComponent(whatsappText)}`;
    setLastWhatsappUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setErrors({});
    setSubmitted(true);
    setFormState({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#F5F2EB]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Header + Physical Die-Cut Business Cards / Boarding Passes */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <span className="font-mono text-sm uppercase tracking-widest text-[#D94E28]">
                Dispatch · Boarding Passes & Direct Line
              </span>
              <h2 className="mt-2 font-serif text-5xl sm:text-6xl text-[#1C1B19] tracking-tight">
                {isFriend
                  ? "Slide into the DMs or send a proper email."
                  : "Let’s Build Something Tactile."}
              </h2>
            </div>

            <div className="space-y-5">
            {/* Ticket 1: Instagram */}
            <motion.a
              href={SITE_META.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, rotate: -0.5 }}
              transition={SPRING_SNAPPY}
              className="group relative flex items-center justify-between rounded-2xl border border-[#1C1B19] bg-[#ECE7DC] p-5 shadow-[4px_4px_0px_#1C1B19]"
            >
              {/* Subtle corner perforation notches */}
              <span
                aria-hidden="true"
                className="absolute -left-2 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#F5F2EB] border-r border-[#1C1B19]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#F5F2EB] border-l border-[#1C1B19]"
              />

              <div className="pl-2 flex items-center gap-4">
                <div
                  style={{
                    background:
                      "linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 80%, #515BD4 100%)",
                  }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#5E5A52]">
                    PASS 01 · INSTAGRAM
                  </span>
                  <p className="font-serif text-2xl text-[#1C1B19]">
                    {SITE_META.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#1C1B19] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            {/* Ticket 2: LeoVantage Agency */}
            <motion.a
              href={SITE_META.agencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, rotate: 0.5 }}
              transition={SPRING_SNAPPY}
              className="group relative flex items-center justify-between rounded-2xl border border-[#1C1B19] bg-[#F5F2EB] text-[#1C1B19] p-5 shadow-[4px_4px_0px_#1C1B19]"
            >
              <span
                aria-hidden="true"
                className="absolute -left-2 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#F5F2EB] border-r border-[#1C1B19]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#F5F2EB] border-l border-[#1C1B19]"
              />

              <div className="pl-2 flex items-center gap-4">
                <div
                  style={{ width: "44px", height: "44px", flexShrink: 0 }}
                  className="overflow-hidden rounded-xl border border-[#1C1B19]/20 bg-[#0A1026] p-1"
                >
                  <img
                    src={LEOVANTAGE_DATA.logo}
                    alt="LeoVantage Web Studio"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    className="rounded-lg"
                  />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#5E5A52]">
                    PASS 02 · AGENCY
                  </span>
                  <p className="font-serif text-2xl text-[#1C1B19]">
                    {SITE_META.agencyDomain}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#1C1B19] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            {/* Ticket 3: Email Copy-to-Clipboard */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING_SNAPPY}
              className="relative flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1C1B19] bg-[#F5F2EB] p-5 shadow-[4px_4px_0px_#2E4A3E]"
            >
              <span
                aria-hidden="true"
                className="absolute -left-2 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#F5F2EB] border-r border-[#1C1B19]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#F5F2EB] border-l border-[#1C1B19]"
              />

              <div className="pl-2 flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-[#D8D2C5] shadow-xs">
                  {/* Authentic Multi-Color Gmail M Icon */}
                  <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                    <path fill="#4285F4" d="M22 6.2V18a2 2 0 0 1-2 2h-2V10.4L12 15 6 10.4V20H4a2 2 0 0 1-2-2V6.2c0-1.45 1.63-2.28 2.8-1.4L12 10.2l7.2-5.4C20.37 3.92 22 4.75 22 6.2z" />
                    <path fill="#34A853" d="M18 10.4V20h2a2 2 0 0 0 2-2V7.6l-4 2.8z" />
                    <path fill="#FBBC05" d="M2 7.6V18a2 2 0 0 0 2 2h2v-9.6l-4-2.8z" />
                    <path fill="#EA4335" d="M19.2 4.8L12 10.2 4.8 4.8C3.63 3.92 2 4.75 2 6.2v1.4l4 2.8 6 4.6 6-4.6 4-2.8V6.2c0-1.45-1.63-2.28-2.8-1.4z" />
                  </svg>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#5E5A52]">
                    PASS 03 · DIRECT EMAIL
                  </span>
                  <p className="font-mono text-sm sm:text-base text-[#1C1B19] font-medium break-all">
                    {SITE_META.email}
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                onClick={copyEmail}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_SNAPPY}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider cursor-pointer transition-colors ${
                  copied
                    ? "bg-[#2E4A3E] text-[#F5F2EB]"
                    : "bg-[#1C1B19] text-[#F5F2EB] hover:bg-[#D94E28]"
                }`}
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5" /> Copied!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>

            {/* Ticket 4: Direct Phone Numbers */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING_SNAPPY}
              className="relative flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1C1B19] bg-[#ECE7DC] p-5 shadow-[4px_4px_0px_#D94E28]"
            >
              <span
                aria-hidden="true"
                className="absolute -left-2 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#F5F2EB] border-r border-[#1C1B19]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#F5F2EB] border-l border-[#1C1B19]"
              />

              <div className="pl-2 flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16A34A] text-white shadow-sm">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                  </svg>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#5E5A52]">
                    PASS 04 · DIRECT PHONE
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                    {SITE_META.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:+91${num}`}
                        className="font-mono text-sm sm:text-base text-[#1C1B19] font-semibold hover:text-[#D94E28] transition-colors"
                      >
                        +91 {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

          {/* Right: Minimal Bottom-Border Contact Form (Top-aligned with Dispatch, Bottom-aligned with Pass 04) */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-[#D8D2C5] bg-[#ECE7DC]/70 p-7 sm:p-10">
            <div>
              <h3 className="font-serif text-4xl text-[#1C1B19]">
                {isFriend ? "Drop a note" : "Start a conversation"}
              </h3>
              <p className="mt-2 font-mono text-sm sm:text-base font-semibold text-[#1C1B19]/85">
                {isFriend
                  ? "Project inquiry, game dev talk, or chai meetup."
                  : "Available for LeoVantage web projects, 3D collaborations & internships."}
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SPRING_SNAPPY}
                className="mt-8 rounded-2xl border border-[#2E4A3E] bg-[#F5F2EB] p-6 text-center"
              >
                <p className="font-serif text-2xl text-[#1C1B19]">
                  Opening WhatsApp...
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-[#5E5A52]">
                  Your message is ready to send directly to{" "}
                  <span className="font-mono font-semibold text-[#1C1B19]">+91 6265946072</span> on WhatsApp.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  {lastWhatsappUrl && (
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white hover:bg-[#15803D] transition-colors"
                    >
                      Open WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-[#1C1B19] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                  >
                    Send another
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 flex-1 flex flex-col justify-between gap-6">
                {/* Hidden anti-spam honeypot field */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="space-y-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-bold uppercase tracking-widest text-[#1C1B19]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={60}
                    value={formState.name}
                    onChange={(e) => {
                      // Allow only letters, spaces, dots, hyphens, and apostrophes
                      const sanitized = e.target.value.replace(/[^a-zA-Z\s.'-]/g, "");
                      setFormState((s) => ({ ...s, name: sanitized }));
                      if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                    }}
                    placeholder="e.g. Aarav Verma"
                    className={`mt-1.5 w-full border-b-2 bg-transparent py-2.5 text-base font-semibold text-[#1C1B19] placeholder:font-medium placeholder:text-[#5E5A52]/80 focus:outline-none transition-colors ${
                      errors.name
                        ? "border-[#D94E28]"
                        : "border-[#1C1B19]/45 focus:border-[#D94E28]"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 font-mono text-xs font-semibold text-[#D94E28]">
                      {errors.name}
                    </p>
                  )}
                </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs font-bold uppercase tracking-widest text-[#1C1B19]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={100}
                        value={formState.email}
                        onChange={(e) => {
                          const sanitized = e.target.value.replace(/\s/g, "");
                          setFormState((s) => ({ ...s, email: sanitized }));
                          if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                        }}
                        placeholder="you@domain.com"
                        className={`mt-1.5 w-full border-b-2 bg-transparent py-2.5 text-base font-semibold text-[#1C1B19] placeholder:font-medium placeholder:text-[#5E5A52]/80 focus:outline-none transition-colors ${
                          errors.email
                            ? "border-[#D94E28]"
                            : "border-[#1C1B19]/45 focus:border-[#D94E28]"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 font-mono text-xs font-semibold text-[#D94E28]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-mono text-xs font-bold uppercase tracking-widest text-[#1C1B19]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        required
                        maxLength={16}
                        value={formState.phone}
                        onChange={(e) => {
                          // Allow only digits, +, spaces, and hyphens
                          const sanitized = e.target.value.replace(/[^\d+\s-]/g, "");
                          setFormState((s) => ({ ...s, phone: sanitized }));
                          if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
                        }}
                        placeholder="+91 98765 43210"
                        className={`mt-1.5 w-full border-b-2 bg-transparent py-2.5 text-base font-semibold text-[#1C1B19] placeholder:font-medium placeholder:text-[#5E5A52]/80 focus:outline-none transition-colors ${
                          errors.phone
                            ? "border-[#D94E28]"
                            : "border-[#1C1B19]/45 focus:border-[#D94E28]"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 font-mono text-xs font-semibold text-[#D94E28]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-bold uppercase tracking-widest text-[#1C1B19]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    maxLength={1000}
                    value={formState.message}
                    onChange={(e) => {
                      setFormState((s) => ({ ...s, message: e.target.value }));
                      if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                    }}
                    placeholder={
                      isFriend
                        ? "Tell me what you're building (or what game we're playing)..."
                        : "Tell me about your project, timeline, or idea..."
                    }
                    className={`mt-1.5 w-full resize-none border-b-2 bg-transparent py-2.5 text-base font-semibold text-[#1C1B19] placeholder:font-medium placeholder:text-[#5E5A52]/80 focus:outline-none transition-colors ${
                      errors.message
                        ? "border-[#D94E28]"
                        : "border-[#1C1B19]/45 focus:border-[#D94E28]"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 font-mono text-xs font-semibold text-[#D94E28]">
                      {errors.message}
                    </p>
                  )}
                </div>

                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1B19] px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-[#F5F2EB] hover:bg-[#D94E28] transition-colors cursor-pointer"
                >
                  Send Dispatch <Send className="h-4 w-4" />
                </motion.button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
