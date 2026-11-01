"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  Award,
  Sparkles,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { portfolioData, type Experience } from "@/data/portfolioData";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/50 border border-cyan-200 dark:border-cyan-800/40 text-xs font-semibold text-cyan-700 dark:text-cyan-300 uppercase tracking-wider mb-3"
          >
            <Briefcase className="w-3.5 h-3.5" />
            Career Journey
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Professional Experience Timeline
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-base text-slate-600 dark:text-slate-400"
          >
            Track record of driving mission-critical financial systems, core SDKs, and full-stack software.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 transform sm:-translate-x-1/2 opacity-30 dark:opacity-40" />

          <div className="space-y-12">
            {portfolioData.experiences.map((exp: Experience, index: number) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-4 border-indigo-600 dark:border-indigo-400 z-20 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-ping" />
                  </div>

                  {/* Spacer for Alternate Column */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Timeline Card */}
                  <div
                    className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${
                      isEven ? "sm:pr-10" : "sm:pl-10"
                    }`}
                  >
                    <div className="glass-card glass-card-hover p-6 sm:p-7 rounded-3xl relative overflow-hidden">
                      
                      {/* Highlight Ribbon / Tag */}
                      {exp.highlight && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 mb-3">
                          <Award className="w-3.5 h-3.5" />
                          <span>{exp.highlight}</span>
                        </div>
                      )}

                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <h3 className="text-lg sm:text-xl font-heading font-bold text-slate-900 dark:text-white">
                          {exp.role}
                        </h3>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 w-fit">
                          {exp.type}
                        </span>
                      </div>

                      <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-3">
                        {exp.company}
                      </div>

                      {/* Metadata */}
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4 pb-4 border-b border-slate-200/80 dark:border-white/10">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Bullet Achievements */}
                      <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5">
                        {exp.description.map((bullet, bIdx) => {
                          const colonIndex = bullet.indexOf(":");
                          if (colonIndex !== -1 && colonIndex < 70) {
                            const title = bullet.slice(0, colonIndex);
                            const text = bullet.slice(colonIndex + 1);
                            return (
                              <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                                <ChevronRight className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                                <span>
                                  <strong className="font-semibold text-slate-900 dark:text-white">
                                    {title}:
                                  </strong>
                                  {text}
                                </span>
                              </li>
                            );
                          }
                          return (
                            <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                              <ChevronRight className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </li>
                          );
                        })}
                      </ul>

                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2.5 py-0.5 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/5"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
