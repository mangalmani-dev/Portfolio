import React, { useState } from "react";
import { motion } from "framer-motion";
import { projectsData } from "../../data/portfolioData";
import { FiGithub, FiExternalLink, FiStar, FiCheck, FiLayers } from "react-icons/fi";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-mono mb-4"
          >
            <FiLayers className="w-3.5 h-3.5" />
            <span>FEATURED WORK</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Crafted for <span className="text-gradient">Performance & Scale</span>
          </motion.h2>

          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mt-4 font-light text-base">
            A showcase of production-ready full-stack web applications, real-time messaging systems, and client solutions.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`group relative rounded-3xl glass-panel ${
                project.featured ? "border-blue-500/50 shadow-[0_0_40px_rgba(59,130,246,0.15)]" : ""
              } overflow-hidden glass-panel-hover flex flex-col justify-between`}
            >
              <div>
                {/* Project Image Banner with Overlay */}
                <div className="relative h-60 w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 dark:from-[#090d16] via-transparent to-transparent" />

                  {/* Featured Tag */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/90 text-white text-xs font-semibold shadow-lg backdrop-blur-md">
                      <FiStar className="w-3.5 h-3.5 fill-current text-yellow-300" />
                      <span>Featured System</span>
                    </div>
                  )}

                  {/* Title & Subtitle Badge Overlay */}
                  <div className="absolute bottom-4 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6">
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>

                  {/* Key Features Checklist */}
                  <div className="space-y-2 mb-6">
                    {project.features.slice(0, 3).map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <FiCheck className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-200/80 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60 text-[11px] font-mono text-slate-800 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 pb-6 pt-0 flex items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${
                    project.liveUrl ? "flex-1" : "w-full"
                  } inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-white hover:border-blue-500 transition-all duration-300`}
                >
                  <FiGithub className="w-4 h-4" />
                  <span>View Repository</span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-xs font-semibold text-white shadow-md hover:from-blue-500 hover:to-purple-500 transition-all duration-300"
                  >
                    <span>Live Demo</span>
                    <FiExternalLink className="w-4 h-4" />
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
