"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Server,
  Layout,
  Database,
  Cpu,
  Coffee,
  Terminal,
  FileCode,
  Globe,
  Zap,
  Layers,
  Compass,
  Atom,
  Palette,
  HardDrive,
  Search,
  Bot,
  Sparkles,
  GitBranch,
  CheckCircle2,
  Workflow,
  ShieldCheck,
  Code2,
} from "lucide-react";
import { portfolioData, type SkillCategory } from "@/data/portfolioData";

// Icon mapping helper
const iconMap: Record<string, React.ReactNode> = {
  Coffee: <Coffee className="w-5 h-5 text-amber-500" />,
  Terminal: <Terminal className="w-5 h-5 text-emerald-500" />,
  Database: <Database className="w-5 h-5 text-indigo-500" />,
  Code2: <Code2 className="w-5 h-5 text-blue-500" />,
  FileCode: <FileCode className="w-5 h-5 text-yellow-500" />,
  Server: <Server className="w-5 h-5 text-indigo-500" />,
  Globe: <Globe className="w-5 h-5 text-cyan-500" />,
  Zap: <Zap className="w-5 h-5 text-amber-400" />,
  Layers: <Layers className="w-5 h-5 text-emerald-400" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-blue-400" />,
  Compass: <Compass className="w-5 h-5 text-red-500" />,
  Atom: <Atom className="w-5 h-5 text-cyan-400" />,
  Palette: <Palette className="w-5 h-5 text-teal-400" />,
  Layout: <Layout className="w-5 h-5 text-orange-500" />,
  HardDrive: <HardDrive className="w-5 h-5 text-purple-400" />,
  Cpu: <Cpu className="w-5 h-5 text-green-500" />,
  Search: <Search className="w-5 h-5 text-yellow-400" />,
  Bot: <Bot className="w-5 h-5 text-indigo-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-purple-400" />,
  GitBranch: <GitBranch className="w-5 h-5 text-orange-500" />,
  CheckCircle2: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
  Workflow: <Workflow className="w-5 h-5 text-blue-400" />,
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = ["All", ...portfolioData.skillCategories.map((c) => c.category)];

  const displayedCategories =
    activeTab === "All"
      ? portfolioData.skillCategories
      : portfolioData.skillCategories.filter((c) => c.category === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-black/20">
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
            <Code className="w-3.5 h-3.5" />
            Core Competencies
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Technical Stack & Engineering Matrix
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-base text-slate-600 dark:text-slate-400"
          >
            Proficiencies honed across enterprise banking systems, AI agent integrations, and scalable web architectures.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === cat
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/25 scale-105"
                  : "glass-card text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedCategories.map((categoryGroup: SkillCategory) => (
              <motion.div
                key={categoryGroup.category}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-6 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900 dark:text-white mb-5 pb-3 border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between">
                    <span>{categoryGroup.category}</span>
                    <span className="text-xs font-normal text-slate-400">
                      {categoryGroup.skills.length} skills
                    </span>
                  </h3>

                  <div className="space-y-4">
                    {categoryGroup.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="group">
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2.5">
                            <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200/60 dark:border-white/5">
                              {iconMap[skill.iconName] || <Code className="w-4 h-4 text-indigo-400" />}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                              {skill.name}
                            </span>
                          </div>
                          <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Progress Indicator */}
                        <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: sIdx * 0.05 }}
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/50 dark:border-white/5 text-[11px] text-slate-400 dark:text-slate-500 flex justify-between items-center">
                  <span>Enterprise Tested</span>
                  <span className="text-emerald-500 font-medium">Production Ready</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
