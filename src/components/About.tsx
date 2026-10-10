"use client";

import { motion } from "framer-motion";
import {
  Award,
  ShieldCheck,
  Zap,
  Bot,
  Database,
  Building2,
  CheckCircle,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function About() {
  const { about } = portfolioData.personal;

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800/40 text-xs font-semibold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider mb-3"
          >
            <Building2 className="w-3.5 h-3.5" />
            Engineering Background & Accolades
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Engineering Enterprise Financial Systems & Accelerating with AI
          </motion.h2>
        </div>

        {/* 2-Column Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Narrative & Stats (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-lg"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white mb-4">
                Full-Stack Backend Engineer with Banking Domain Depth
              </h3>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {about.intro}
              </p>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {about.detailed}
              </p>

              {/* Core Strengths */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "ISO 20022 (MT-to-MX) Financial Messaging",
                  "Core Banking SDKs (LoanIQ & Risk Atlas)",
                  "Autonomous Agentic AI & MCP Integrations",
                  "High-Throughput Spring Boot & REST Microservices",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics Counter Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200/80 dark:border-white/10">
              {about.stats.map((stat, i) => (
                <div key={i} className="text-center p-3 rounded-2xl bg-white/50 dark:bg-white/[0.02]">
                  <div className="text-2xl sm:text-3xl font-extrabold font-heading text-indigo-600 dark:text-indigo-400">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Rising Star Award Card & Feature Highlights (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Spotlight Award Card */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-purple-500/5 to-indigo-500/10 border-2 border-amber-500/30 dark:border-amber-400/30 backdrop-blur-xl shadow-xl overflow-hidden"
            >
              {/* Background badge glow */}
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-white shadow-lg shadow-amber-500/30">
                  <Award className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40">
                  {about.award.date}
                </span>
              </div>

              <h4 className="text-xl font-heading font-bold text-slate-900 dark:text-white mb-1">
                {about.award.title}
              </h4>
              <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 mb-3 tracking-wide">
                {about.award.org}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.award.description}
              </p>
            </motion.div>

            {/* AI-Driven Development Pill Card */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="glass-card p-6 rounded-3xl border border-indigo-200/60 dark:border-indigo-900/40 shadow-md flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  Pioneering Agentic AI & MCP
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Early adopter of Model Context Protocol (MCP) servers and autonomous coding agents like Sweep AI to automate legacy code migration, generate enterprise specs, and cut cycle times.
                </p>
              </div>
            </motion.div>

            {/* Financial Security & Resilience Pill Card */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="glass-card p-6 rounded-3xl border border-cyan-200/60 dark:border-cyan-900/40 shadow-md flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  Tier-1 Financial Resilience
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Hands-on engineering for Swift/CBPR+ ISO 20022 compliance, handling mission-critical cross-border payment structures with zero-downtime tolerance.
                </p>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
