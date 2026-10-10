"use client";

import { ArrowUp, Github, Linkedin, Mail, Heart } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-black/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="font-heading font-bold text-lg text-slate-900 dark:text-white">
              {portfolioData.personal.name}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Associate Software Engineer at BNP Paribas • ISO 20022 & AI Workflows
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-xl hover:text-indigo-600 dark:hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-xl hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              aria-label="Email Bhavesh"
              className="p-2 rounded-xl hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Back to top & Copyright */}
          <div className="flex items-center gap-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} Bhavesh Karapu. All rights reserved.
            </div>

            <button
              onClick={scrollToTop}
              id="back-to-top-btn"
              aria-label="Back to top of page"
              className="p-2.5 rounded-xl glass-card hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all shadow-sm"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
