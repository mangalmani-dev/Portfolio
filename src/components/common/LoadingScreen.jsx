import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Initializing system architecture...");

  useEffect(() => {
    const statuses = [
      "Initializing system architecture...",
      "Loading backend modules & APIs...",
      "Configuring database schemas...",
      "Rendering UI design system...",
      "System Ready."
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 4;
        if (next >= 25 && next < 50) setStatusText(statuses[1]);
        else if (next >= 50 && next < 75) setStatusText(statuses[2]);
        else if (next >= 75 && next < 95) setStatusText(statuses[3]);
        else if (next >= 95) setStatusText(statuses[4]);

        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onFinish();
          }, 400);
          return 100;
        }
        return next;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] text-slate-100"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
    >
      <div className="w-full max-w-md px-6 flex flex-col items-center text-center">
        {/* Animated Brand Symbol */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mb-8"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 p-[2px] shadow-[0_0_40px_rgba(59,130,246,0.5)]">
            <div className="w-full h-full bg-[#090d16] rounded-2xl flex items-center justify-center font-mono text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              MT
            </div>
          </div>
          <div className="absolute -inset-1 rounded-2xl bg-blue-500/20 blur-lg animate-pulse" />
        </motion.div>

        {/* Developer Name */}
        <motion.h1
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl font-bold tracking-tight text-white mb-2"
        >
          Mangalmani Tiwari
        </motion.h1>
        
        <p className="font-mono text-xs text-slate-400 mb-8 tracking-widest uppercase">
          Full Stack Engineer
        </p>

        {/* Progress Bar & Percentage */}
        <div className="w-full bg-slate-900/80 border border-slate-800 rounded-full h-2 overflow-hidden mb-4 p-[1px]">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Terminal status feedback */}
        <div className="flex items-center justify-between w-full font-mono text-xs text-slate-400 px-1">
          <span className="truncate text-left text-cyan-400">{statusText}</span>
          <span className="font-semibold text-slate-300 ml-2">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
