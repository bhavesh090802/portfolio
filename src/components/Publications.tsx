"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Award,
  ExternalLink,
  Github,
  FileCheck2,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function Publications() {
  const publications = portfolioData.projects.filter(
    (p) => p.category === "Research Publications"
  );

  return (
    <section id="publications" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-800/40 text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wider mb-3"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Scholarly Contributions
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Peer-Reviewed Academic Publications
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-base text-slate-600 dark:text-slate-400"
          >
            Original machine learning research papers presented at international conferences and published in indexed scientific journals.
          </motion.p>
        </div>

        {/* Publications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {publications.map((pub, idx) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-card glass-card-hover p-7 sm:p-8 rounded-3xl border border-purple-500/20 dark:border-purple-400/20 shadow-xl flex flex-col justify-between relative overflow-hidden"
            >
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-full pointer-events-none" />

              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30">
                    <Award className="w-3.5 h-3.5" />
                    <span>{pub.conference}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">
                    Peer-Reviewed
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white mb-3">
                  {pub.title}
                </h3>

                {/* Abstract Summary */}
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {pub.description}
                </p>

                {/* Topics / Keywords */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {pub.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-5 border-t border-slate-200/70 dark:border-white/10">
                <div className="flex items-center gap-3">
                  {pub.github && (
                    <a
                      href={pub.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 glass-card hover:border-purple-500/40 transition-all"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code Repository</span>
                    </a>
                  )}
                </div>

                {pub.paperLink && (
                  <a
                    href={pub.paperLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 shadow-md shadow-purple-500/25 transition-all"
                  >
                    <span>Read Paper</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
