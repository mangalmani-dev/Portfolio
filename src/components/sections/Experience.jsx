import React from "react";
import { motion } from "framer-motion";
import { experienceData } from "../../data/portfolioData";
import { Briefcase, Calendar, MapPin, CheckCircle } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono mb-4"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER PATH</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Engineering <span className="text-gradient">Experience</span>
          </motion.h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-transparent -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {experienceData.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className={`relative flex flex-col sm:flex-row items-start ${
                  idx % 2 === 0 ? "sm:flex-row-reverse" : ""
                } justify-between gap-8`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 border-4 border-slate-900 dark:border-[#030712] shadow-[0_0_12px_#38bdf8] z-10 hidden sm:block" />

                {/* Content Box */}
                <div className="w-full sm:w-[calc(50%-2rem)] rounded-2xl glass-panel glass-panel-hover p-6">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-cyan-600 dark:text-cyan-400 font-mono text-xs font-semibold">
                      {exp.type}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 mb-4 font-mono">
                    <span>{exp.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-purple-500" />
                      {exp.location}
                    </span>
                  </div>

                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-4 font-light">
                    {exp.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800/60">
                    {exp.achievements.map((ach, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
