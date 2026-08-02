import React from "react";
import { motion } from "framer-motion";
import { aboutData } from "../../data/portfolioData";
import { Server, Code2, Database, ShieldCheck, BrainCircuit, Sparkles, CheckCircle2, Terminal } from "lucide-react";

export default function About() {
  const iconMap = {
    Server: Server,
    Code2: Code2,
    Database: Database,
    ShieldCheck: ShieldCheck,
    BrainCircuit: BrainCircuit,
    Sparkles: Sparkles
  };

  return (
    <section id="about" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-500 dark:text-cyan-400 text-xs font-mono mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>ABOUT ME</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight max-w-3xl"
          >
            Engineering scalable systems with{" "}
            <span className="text-gradient">precision & purpose</span>
          </motion.h2>
        </div>

        {/* 2-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Column: Text & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {aboutData.heading}
            </h3>

            {aboutData.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-slate-600 dark:text-slate-300 leading-relaxed font-light text-base sm:text-lg">
                {paragraph}
              </p>
            ))}

            {/* Quick Engineering Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              {[
                "High-Throughput Backend APIs",
                "Relational & NoSQL Schema Design",
                "JWT & OAuth Security Protocols",
                "Algorithmic Problem Solving",
                "Full-Stack React Applications",
                "AI/ML Model Integration"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-slate-800 dark:text-slate-200 font-medium text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Terminal Window Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-[#090d16] border border-slate-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
              
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                </div>
                <div className="flex items-center gap-1 text-slate-400 font-mono text-xs">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>mangalmani.config.ts</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400">TypeScript</span>
              </div>

              {/* Terminal Code Snippet */}
              <div className="p-5 font-mono text-xs leading-relaxed text-slate-300 overflow-x-auto">
                <p className="text-purple-400">
                  <span className="text-blue-400">interface</span> DeveloperProfile &#123;
                </p>
                <p className="pl-4 text-slate-300">
                  name: <span className="text-emerald-300">'Mangalmani Tiwari'</span>;
                </p>
                <p className="pl-4 text-slate-300">
                  role: <span className="text-emerald-300">'Full Stack Engineer'</span>;
                </p>
                <p className="pl-4 text-slate-300">
                  passions: [<span className="text-emerald-300">'Backend'</span>, <span className="text-emerald-300">'APIs'</span>, <span className="text-emerald-300">'AI'</span>];
                </p>
                <p className="pl-4 text-slate-300">
                  status: <span className="text-emerald-300">'Building Scalable Systems'</span>;
                </p>
                <p className="text-purple-400">&#125;</p>

                <p className="mt-4 text-slate-400">// Engineering Philosophy</p>
                <p className="text-blue-400">
                  const <span className="text-yellow-300">buildSystem</span> = (
                  <span className="text-slate-200">requirements</span>
                  ) =&gt; &#123;
                </p>
                <p className="pl-4 text-slate-300">
                  <span className="text-purple-400">return</span> &#123;
                </p>
                <p className="pl-8 text-slate-300">
                  architecture: <span className="text-emerald-300">'Clean & Modular'</span>,
                </p>
                <p className="pl-8 text-slate-300">
                  security: <span className="text-emerald-300">'JWT & RBAC'</span>,
                </p>
                <p className="pl-8 text-slate-300">
                  performance: <span className="text-emerald-300">'Sub-100ms Latency'</span>,
                </p>
                <p className="pl-4 text-slate-300">&#125;;</p>
                <p className="text-blue-400">&#125;;</p>
              </div>

            </div>
          </motion.div>

        </div>

        {/* 6 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aboutData.pillars.map((pillar, idx) => {
            const IconComponent = iconMap[pillar.icon] || Server;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-6 rounded-2xl glass-panel glass-panel-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-blue-400 transition-all">
                  <IconComponent className="w-6 h-6 text-cyan-500 dark:text-cyan-400 group-hover:text-blue-600 dark:group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-light">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
