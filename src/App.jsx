import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./components/common/LoadingScreen";
import ScrollProgress from "./components/common/ScrollProgress";
import MouseGlow from "./components/common/MouseGlow";
import BackgroundGrid from "./components/common/BackgroundGrid";
import Navbar from "./components/common/Navbar";
import ScrollToTop from "./components/common/ScrollToTop";
import AiAgent from "./components/common/AiAgent";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] relative selection:bg-cyan-500/30 selection:text-cyan-200 transition-colors duration-300">
      {/* Loading Splash Overlay */}
      <AnimatePresence>
        {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          {/* Scroll Progress Indicator Top Bar */}
          <ScrollProgress />

          {/* Mouse Pointer Radial Glow Effect */}
          <MouseGlow />

          {/* Dynamic Cyber Grid & Glowing Gradient Background */}
          <BackgroundGrid />

          {/* Sticky Navigation Bar */}
          <Navbar />

          {/* Page Sections */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />

          {/* Floating Back to Top Button & AI Agent */}
          <ScrollToTop />
          <AiAgent />
        </>
      )}
    </div>
  );
}
