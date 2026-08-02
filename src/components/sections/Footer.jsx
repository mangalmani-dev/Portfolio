import React from "react";
import { personalData, navLinks } from "../../data/portfolioData";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 bg-slate-100 dark:bg-[#02050b] border-t border-slate-200 dark:border-slate-800/80 pt-16 pb-12 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800/80">
          
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 p-[1.5px]">
                <div className="w-full h-full bg-slate-900 dark:bg-[#090d16] rounded-[10px] flex items-center justify-center font-mono font-bold text-cyan-400 text-sm">
                  MT
                </div>
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                Mangalmani Tiwari
              </span>
            </div>

            <p className="text-slate-600 dark:text-slate-400 text-sm font-light max-w-sm leading-relaxed">
              Full Stack Engineer specializing in modern web applications, real-time messaging systems, and scalable cloud architectures.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 mt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for engineering contracts & full-time roles</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h4 className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-slate-600 dark:text-slate-400 hover:text-cyan-500 transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect & Back to Top */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-6">
            <div>
              <h4 className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3 md:text-right">
                Connect
              </h4>
              <div className="flex items-center gap-3">
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white hover:border-blue-500 transition-all"
                  aria-label="GitHub"
                >
                  <FiGithub className="w-4 h-4" />
                </a>
                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-500 hover:border-blue-500 transition-all"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personalData.email}`}
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-purple-500 hover:border-purple-500 transition-all"
                  aria-label="Email"
                >
                  <FiMail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white hover:border-blue-500 transition-all group shadow-sm cursor-pointer"
            >
              <span>Back to Top</span>
              <FiArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-cyan-500" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Mangalmani Tiwari. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with React, Tailwind & Framer Motion
          </p>
        </div>

      </div>
    </footer>
  );
}
