import React from "react";
import { motion } from "framer-motion";
import { educationData, achievementsData } from "../../data/portfolioData";
import { GraduationCap, Award, Calendar, Trophy, CheckCircle2 } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="relative py-20 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-mono mb-4"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC & ACHIEVEMENTS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Education & <span className="text-gradient">Achievements</span>
          </motion.h2>
        </div>

        {/* Education Timeline Cards */}
        <div className="max-w-4xl mx-auto space-y-6 mb-16">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="rounded-3xl glass-panel glass-panel-hover p-6 sm:p-8 flex flex-col md:flex-row items-start gap-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600/30 to-purple-600/30 border border-blue-500/40 flex items-center justify-center shrink-0 shadow-md">
                <GraduationCap className="w-6 h-6 text-cyan-500 dark:text-cyan-400" />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {edu.degree}
                  </h3>
                  <span className="flex items-center gap-1 font-mono text-xs text-slate-600 dark:text-slate-400 bg-slate-200/80 dark:bg-slate-800/80 px-3 py-1 rounded-full">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    {edu.period}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-cyan-600 dark:text-cyan-400 font-mono mb-3">
                  {edu.institution}
                </p>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-3">
                  <Award className="w-3.5 h-3.5" />
                  <span>{edu.grade}</span>
                </div>

                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed font-light">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements Showcase */}
        {achievementsData && achievementsData.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>Honors & Key Achievements</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {achievementsData.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="rounded-2xl glass-panel glass-panel-hover p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-cyan-500 dark:text-cyan-400 font-mono text-xs font-semibold mb-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{item.organization}</span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
