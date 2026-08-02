import React from "react";

export default function BackgroundGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Cyber Grid background lines */}
      <div className="absolute inset-0 bg-cyber-grid opacity-[0.14]" />
      
      {/* Top Radial glow gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-blue-500/10 via-purple-500/5 to-transparent blur-3xl rounded-full pointer-events-none" />
      
      {/* Ambient static blur glow corners */}
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-1/3 -right-20 w-80 h-80 bg-purple-600/10 dark:bg-purple-600/15 rounded-full blur-3xl opacity-60" />

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg-main)] to-transparent" />
    </div>
  );
}
