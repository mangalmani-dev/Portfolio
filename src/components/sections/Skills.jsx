import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillsData } from "../../data/portfolioData";
import { 
  SiReact, SiJavascript, SiHtml5, SiTailwindcss, 
  SiNodedotjs, SiExpress, SiJsonwebtokens, SiPostgresql, 
  SiMongodb, SiPrisma, SiGit, SiGithub, SiDocker, 
  SiPostman, SiCloudinary, SiVercel, SiRender, SiPython, SiScikitlearn,
  SiNextdotjs, SiRedis, SiSocketdotio
} from "react-icons/si";
import { FaCss3Alt, FaJava } from "react-icons/fa";
import { TbApi, TbBrain } from "react-icons/tb";
import { FiCheckCircle, FiCpu } from "react-icons/fi";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const iconMap = {
    SiReact, SiJavascript, SiHtml5, SiCss3: FaCss3Alt, SiTailwindcss,
    SiNodedotjs, SiExpress, SiJsonwebtokens, SiPostgresql,
    SiMongodb, SiPrisma, SiGit, SiGithub, SiDocker,
    SiPostman, SiCloudinary, SiVercel, SiRender, SiPython, SiScikitlearn,
    SiNextdotjs, SiRedis, SiSocketdotio, FaJava,
    TbApi, TbBrain
  };

  const categories = ["All", ...skillsData.map((cat) => cat.category)];

  const filteredCategories = activeCategory === "All"
    ? skillsData
    : skillsData.filter((cat) => cat.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-mono mb-4"
          >
            <FiCpu className="w-3.5 h-3.5" />
            <span>TECHNICAL ARCHITECTURE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Skills & <span className="text-gradient">Technology Stack</span>
          </motion.h2>

          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mt-4 font-light text-base">
            Modern tools, frameworks, and technologies I utilize to engineer reliable software systems.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                  isActive
                    ? "text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 bg-slate-200/70 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((group) => (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl glass-panel glass-panel-hover p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Category Title */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800/80">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
                      {group.category}
                    </h3>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-200/80 dark:bg-slate-800/60 px-2.5 py-1 rounded-md">
                      {group.skills.length} Skills
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 font-light">
                    {group.description}
                  </p>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {group.skills.map((skill) => {
                      const IconComp = iconMap[skill.icon] || FiCheckCircle;
                      return (
                        <div
                          key={skill.name}
                          className="group/skill flex items-center gap-3 p-3 rounded-xl bg-slate-100/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/60 hover:border-blue-500/40 hover:bg-white dark:hover:bg-slate-900 transition-all duration-300 shadow-sm"
                        >
                          <div
                            className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-lg flex items-center justify-center shrink-0 group-hover/skill:scale-110 transition-transform"
                            style={{ color: skill.color || "#38BDF8" }}
                          >
                            <IconComp />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate group-hover/skill:text-cyan-500 transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                              Proficient
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
