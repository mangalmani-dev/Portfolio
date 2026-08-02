import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalData } from "../../data/portfolioData";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown, FiCode, FiExternalLink } from "react-icons/fi";
import { Sparkles } from "lucide-react";
import { FaReact, FaNodeJs, FaPython, FaDocker } from "react-icons/fa";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 dark:bg-slate-900/80 light:bg-white/90 border border-slate-700/60 dark:border-slate-700/60 light:border-slate-200 backdrop-blur-xl mb-8 shadow-[0_0_20px_rgba(59,130,246,0.15)] group hover:border-blue-500/50 transition-colors"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-mono text-slate-300 dark:text-slate-300 light:text-slate-700 font-medium tracking-wide">
              {personalData.status}
            </span>
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 ml-1" />
          </motion.div>

          {/* Large Animated Greeting & Name */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-4"
          >
            <span className="block text-slate-400 dark:text-slate-400 light:text-slate-600 text-lg sm:text-xl font-mono tracking-wider mb-2">
              Hi, I'm
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none">
              <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                {personalData.name}
              </span>
            </h1>
          </motion.div>

          {/* Dynamic Rotating Role Animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-12 sm:h-16 flex items-center justify-center mb-6 overflow-hidden"
          >
            <span className="text-xl sm:text-3xl md:text-4xl font-bold font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 mr-2">
              I am a
            </span>
            <div className="relative inline-block h-full">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 35, opacity: 0, filter: "blur(4px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -35, opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block text-xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400 drop-shadow-[0_0_25px_rgba(59,130,246,0.3)]"
                >
                  {personalData.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Headline & Short Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-3xl mx-auto mb-10"
          >
            <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-200 font-medium leading-relaxed mb-4">
              {personalData.headline}
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-light">
              {personalData.shortIntro}
            </p>
          </motion.div>

          {/* Hero Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            {/* View Projects */}
            <button
              onClick={() => scrollToSection("projects")}
              className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>View Projects</span>
              <FiExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Download Resume */}
            <a
              href={personalData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-800 dark:text-slate-200 light:text-slate-800 bg-slate-100 dark:bg-slate-900/90 light:bg-white border border-slate-300 dark:border-slate-700/80 hover:border-blue-500 hover:text-blue-600 dark:hover:text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg group"
            >
              <FiDownload className="w-4 h-4 text-cyan-500 group-hover:translate-y-0.5 transition-transform" />
              <span>View Resume</span>
            </a>

            {/* Contact Me */}
            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-300 light:text-slate-700 bg-slate-200/60 dark:bg-slate-900/50 light:bg-slate-200/80 border border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
            >
              <FiMail className="w-4 h-4 text-purple-500" />
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Social Links Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-5 mb-16"
          >
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white dark:bg-slate-900/80 light:bg-white border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white hover:border-blue-500 transition-all duration-300 hover:scale-110 shadow-md group"
              aria-label="GitHub Profile"
            >
              <FiGithub className="w-5 h-5 group-hover:rotate-6 transition-transform" />
            </a>

            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white dark:bg-slate-900/80 light:bg-white border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500 transition-all duration-300 hover:scale-110 shadow-md group"
              aria-label="LinkedIn Profile"
            >
              <FiLinkedin className="w-5 h-5 group-hover:rotate-6 transition-transform" />
            </a>

            <a
              href={`mailto:${personalData.email}`}
              className="p-3 rounded-full bg-white dark:bg-slate-900/80 light:bg-white border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500 transition-all duration-300 hover:scale-110 shadow-md group"
              aria-label="Email Me"
            >
              <FiMail className="w-5 h-5 group-hover:-rotate-6 transition-transform" />
            </a>
          </motion.div>

          {/* Tech Stack Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="hidden sm:flex items-center gap-6 px-6 py-3 rounded-2xl bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 backdrop-blur-md mb-16 shadow-sm"
          >
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <FiCode className="w-3.5 h-3.5 text-blue-500" /> Core Stack:
            </span>
            <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300 text-sm font-mono">
              <span className="flex items-center gap-1.5 hover:text-cyan-500 transition-colors">
                <FaReact className="text-[#61DAFB]" /> React
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="flex items-center gap-1.5 hover:text-emerald-500 transition-colors">
                <FaNodeJs className="text-[#339933]" /> Node.js
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="flex items-center gap-1.5 hover:text-yellow-500 transition-colors">
                <FaPython className="text-[#3776AB]" /> Python
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="flex items-center gap-1.5 hover:text-blue-500 transition-colors">
                <FaDocker className="text-[#2496ED]" /> Docker
              </span>
            </div>
          </motion.div>

          {/* Animated Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-col items-center gap-2 cursor-pointer group"
            onClick={() => scrollToSection("about")}
          >
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 group-hover:text-cyan-500 transition-colors">
              Scroll Down
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="p-2 rounded-full bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 group-hover:border-blue-500 transition-colors shadow-sm"
            >
              <FiArrowDown className="w-4 h-4 text-cyan-500" />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
