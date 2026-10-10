"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Sparkles,
  Award,
  Terminal,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const currentTagline = portfolioData.personal.taglines[taglineIndex];
    const typingSpeed = isDeleting ? 30 : 60;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentTagline.length) {
          setDisplayedText(currentTagline.slice(0, displayedText.length + 1));
        } else {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentTagline.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % portfolioData.personal.taglines.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, taglineIndex]);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-grid-pattern">
      {/* Ambient background glows */}
      <div className="ambient-glow -top-32 -left-32 w-96 h-96 bg-indigo-500/30" />
      <div className="ambient-glow top-1/3 -right-32 w-96 h-96 bg-cyan-500/25" />
      <div className="ambient-glow -bottom-32 left-1/3 w-96 h-96 bg-purple-500/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 mb-6 shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>Associate Software Engineer @ <strong className="font-semibold text-indigo-600 dark:text-indigo-400">BNP Paribas</strong></span>
            </motion.div>

            {/* Greeting & Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
            >
              Hi, I&apos;m <span className="text-gradient">Bhavesh Karapu</span> 👋
            </motion.h1>

            {/* Typewriter Dynamic Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-14 sm:h-12 mt-3 flex items-center text-lg sm:text-2xl font-semibold text-slate-700 dark:text-slate-300"
            >
              <span className="text-indigo-600 dark:text-indigo-400 mr-2 font-mono">&gt;</span>
              <span className="text-slate-800 dark:text-slate-200">{displayedText}</span>
              <span className="w-0.5 h-6 bg-indigo-500 ml-1 animate-pulse" />
            </motion.div>

            {/* Summary Statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed"
            >
              Specializing in high-performance enterprise backend systems, **MT-to-MX (ISO 20022)** financial messaging, and **Core Banking SDKs** at BNP Paribas. Pioneering autonomous engineering workflows with **Agentic AI & Model Context Protocol (MCP)**.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                id="hero-explore-projects-cta"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                id="hero-contact-cta"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-800 dark:text-white glass-card hover:bg-slate-100 dark:hover:bg-white/10 transition-all border border-slate-300/80 dark:border-white/10 transform hover:-translate-y-0.5 shadow-sm"
              >
                <span>Get in Touch</span>
                <Mail className="w-4 h-4 text-indigo-500" />
              </a>
            </motion.div>

            {/* Social Links Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex items-center gap-4 text-slate-500 dark:text-slate-400"
            >
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
                Connect:
              </span>
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                id="hero-github-link"
                className="p-2.5 rounded-xl glass-card hover:text-indigo-600 dark:hover:text-white hover:border-indigo-400/50 transition-all transform hover:scale-110 shadow-sm"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                id="hero-linkedin-link"
                className="p-2.5 rounded-xl glass-card hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-400/50 transition-all transform hover:scale-110 shadow-sm"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                aria-label="Send Email"
                id="hero-email-link"
                className="p-2.5 rounded-xl glass-card hover:text-emerald-500 dark:hover:text-emerald-400 hover:border-emerald-400/50 transition-all transform hover:scale-110 shadow-sm"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>

          </div>

          {/* Right Column: Visual Avatar & Floating Badges (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              
              {/* Outer Glowing Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 blur-2xl opacity-40 animate-pulse-slow" />
              
              {/* Avatar Container */}
              <div className="relative w-full h-full rounded-full p-2 bg-gradient-to-tr from-indigo-500/50 via-purple-500/50 to-cyan-400/50 backdrop-blur-md shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 border-4 border-white/20 relative shadow-inner">
                  <Image
                    src="/bhavesh.jpg"
                    alt="Bhavesh Karapu"
                    fill
                    priority
                    className="object-cover object-top hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 288px, (max-width: 1200px) 384px, 384px"
                    onError={(e) => {
                      // Fallback if local asset is loading
                      const target = e.target as HTMLElement;
                      target.style.display = "none";
                    }}
                  />
                  {/* Fallback Graphic Avatar if image isn't loaded */}
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white p-6">
                    <Terminal className="w-16 h-16 text-indigo-400 mb-2" />
                    <span className="font-heading font-bold text-xl">Bhavesh Karapu</span>
                    <span className="text-xs text-indigo-300 font-mono mt-1">@bhavesh090802</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Rising Star Award */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 sm:-left-8 glass-card p-3 sm:p-3.5 rounded-2xl shadow-xl border border-amber-500/30 flex items-center gap-3 backdrop-blur-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    Accolade
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    Rising Star 2026
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 2: ISO 20022 Specialist */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -right-4 sm:-right-6 glass-card p-3 sm:p-3.5 rounded-2xl shadow-xl border border-indigo-500/30 flex items-center gap-3 backdrop-blur-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-500">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Fintech Systems
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    ISO 20022 / LoanIQ
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 3: Agentic AI & MCP */}
              <motion.div
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="hidden sm:flex absolute top-1/2 -right-8 glass-card p-2.5 rounded-xl shadow-lg border border-cyan-500/30 items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Agentic AI & MCP
                </span>
              </motion.div>

            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-14 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="flex flex-col items-center gap-1 text-slate-400 hover:text-indigo-500 transition-colors"
          >
            <span className="text-xs font-medium tracking-wide">Scroll Down</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
