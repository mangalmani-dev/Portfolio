import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCpu, FiX, FiSend, FiZap, FiUser, FiRotateCcw, FiMessageSquare, FiExternalLink, FiChevronRight } from "react-icons/fi";
import { personalData, aboutData, skillsData, projectsData, experienceData, educationData } from "../../data/portfolioData";

export default function AiAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "agent",
      text: `Hi! 👋 I'm **MangalAI**, Mangalmani's virtual assistant. Ask me anything about his skills, projects, DSA achievements, or availability!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const suggestedQuestions = [
    "What are Mangalmani's key skills?",
    "Tell me about Crop Mitra & CodeMani",
    "What is his DSA & LeetCode background?",
    "Is he available for hire?"
  ];

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  const generateResponse = (userQuery) => {
    const query = userQuery.toLowerCase().trim();

    // Greetings & Agent Info
    if (query === "hi" || query === "hello" || query === "hey" || query.startsWith("hi ") || query.startsWith("hello ") || query.includes("who are you") || query.includes("what is your name")) {
      return {
        text: `Hello! 👋 I'm MangalAI. Ask me directly about Mangalmani's **projects**, **skills**, **LeetCode stats**, **resume**, or **contact details**!`
      };
    }

    // Email / Contact / Hiring / Reach
    if (query.includes("email") || query.includes("contact") || query.includes("hire") || query.includes("reach") || query.includes("available") || query.includes("job")) {
      return {
        text: `📧 **Email**: ${personalData.email}\n💼 **Status**: ${personalData.status}\n🔗 **LinkedIn**: [mangalmani-tiwari](${personalData.linkedin})\n💻 **GitHub**: [mangalmani-dev](${personalData.github})`,
        action: { label: "Go to Contact Form", link: "#contact" }
      };
    }

    // Resume / CV
    if (query.includes("resume") || query.includes("cv")) {
      return {
        text: `📄 You can view and download Mangalmani's resume here: [Open Resume PDF](${personalData.resumeUrl})`
      };
    }

    // LeetCode / DSA / Algorithms
    if (query.includes("leetcode") || query.includes("dsa") || query.includes("algorithm") || query.includes("problem")) {
      return {
        text: `⚡ **DSA & LeetCode**: Mangalmani has solved **300+ DSA problems** on LeetCode covering Arrays, Trees, Dynamic Programming, Graphs, and System Design.`
      };
    }

    // Specific Project: Crop Mitra
    if (query.includes("crop") || query.includes("cropmitra") || query.includes("agriculture")) {
      const crop = projectsData.find(p => p.id === "cropmitra");
      return {
        text: `🌾 **Crop Mitra**: ${crop.subtitle}\n• ${crop.description}\n• **Tech Stack**: ${crop.techStack.join(", ")}\n• **Live Demo**: [Crop Mitra](${crop.liveUrl})`
      };
    }

    // Specific Project: CodeMani
    if (query.includes("codemani") || query.includes("execution")) {
      const code = projectsData.find(p => p.id === "codemani");
      return {
        text: `⚡ **CodeMani**: ${code.subtitle}\n• ${code.description}\n• **Tech Stack**: ${code.techStack.join(", ")}`
      };
    }

    // Specific Project: ChatApp
    if (query.includes("chatapp") || query.includes("chat app") || query.includes("socket")) {
      const chat = projectsData.find(p => p.id === "chatapp");
      return {
        text: `💬 **ChatApp**: ${chat.subtitle}\n• ${chat.description}\n• **Tech Stack**: ${chat.techStack.join(", ")}\n• **Live App**: [ChatApp](${chat.liveUrl})`
      };
    }

    // General Projects
    if (query.includes("project") || query.includes("work") || query.includes("build")) {
      return {
        text: `🚀 **Key Projects**:\n1. **Crop Mitra**: Agri-Commerce & AI Advisory\n2. **CodeMani**: Docker DSA Execution Engine\n3. **ChatApp**: Socket.IO Real-time Messaging\n4. **Finance Backend**: Microservice API with PostgreSQL & Prisma`
      };
    }

    // Skills / Tech Stack
    if (query.includes("skill") || query.includes("stack") || query.includes("technolog") || query.includes("react") || query.includes("node") || query.includes("python") || query.includes("java")) {
      return {
        text: `🛠️ **Technical Skills**:\n• **Languages**: JavaScript, Java, Python, SQL\n• **Frontend**: React.js, Next.js, Tailwind CSS\n• **Backend**: Node.js, Express.js, Socket.IO, REST APIs\n• **Databases/DevOps**: PostgreSQL, MongoDB, Redis, Docker, Prisma ORM`
      };
    }

    // Education / CGPA / College
    if (query.includes("education") || query.includes("cgpa") || query.includes("college") || query.includes("degree") || query.includes("gpa")) {
      return {
        text: `🎓 **Education**: B.Tech in Computer Science & Engineering (2023–2027) at Shree L.R. Tiwari College of Engineering, Mumbai University.\n• **CGPA**: **8.0 / 10**`
      };
    }

    // Experience / Internship
    if (query.includes("experience") || query.includes("intern") || query.includes("compozent")) {
      return {
        text: `💼 **Experience**: Web Development Intern at **Compozent**, building modular REST APIs and frontend components. Currently an independent Full-Stack Developer.`
      };
    }

    // Location
    if (query.includes("location") || query.includes("where") || query.includes("city") || query.includes("country")) {
      return {
        text: `📍 Mangalmani is based in **${personalData.location}** (Open for remote & hybrid roles worldwide).`
      };
    }

    // Fallback response: concise 1-sentence prompt
    return {
      text: `I'm not sure about that specific query. Try asking about Mangalmani's **skills**, **projects**, **LeetCode stats**, **resume**, or **contact info**!`
    };
  };

  const handleSend = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputValue("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const responseObj = generateResponse(text);
      const agentMessage = {
        id: Date.now() + 1,
        sender: "agent",
        text: responseObj.text,
        action: responseObj.action,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, agentMessage]);
      setIsTyping(false);
    }, 700);
  };

  const resetChat = () => {
    setMessages([
      {
        id: 1,
        sender: "agent",
        text: `Hi! 👋 I'm **MangalAI**, Mangalmani's virtual assistant. Ask me anything about his skills, projects, DSA achievements, or availability!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Helper to render basic markdown bold/links
  const renderFormattedText = (content) => {
    const lines = content.split("\n");
    return lines.map((line, idx) => {
      // parse bold **text**
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const formattedLine = parts.map((part, pIdx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={pIdx} className="font-semibold text-slate-900 dark:text-white">{part.slice(2, -2)}</strong>;
        }
        return part;
      });

      return (
        <span key={idx} className="block min-h-[1.25rem]">
          {formattedLine}
        </span>
      );
    });
  };

  return (
    <>
      {/* Catchy Floating Toggle Button with Glowing Cyber Orb */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 p-1.5 pr-5 rounded-full bg-slate-900/90 border border-cyan-500/40 text-white shadow-[0_0_35px_rgba(59,130,246,0.6)] hover:shadow-[0_0_50px_rgba(168,85,247,0.8)] backdrop-blur-xl transition-all duration-300 cursor-pointer overflow-hidden"
        aria-label="AI Assistant Chat"
      >
        {/* Shimmer Light Sweep Effect */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

        {/* Animated Glowing Icon Orb Container */}
        <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-600 to-purple-600 p-[2px] flex items-center justify-center shrink-0 shadow-inner">
          <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center relative overflow-hidden">
            <FiZap className="w-5 h-5 text-cyan-400 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
            <span className="absolute inset-0 bg-cyan-400/10 rounded-full animate-pulse" />
          </div>

          {/* Glowing Green Live Online Beacon */}
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-900" />
        </div>

        {/* Text & Neon AI Badge */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs sm:text-sm font-bold tracking-wider text-slate-100 group-hover:text-cyan-300 transition-colors">
            {isOpen ? "Close AI" : "Ask AI"}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
            LIVE
          </span>
        </div>
      </motion.button>

      {/* Chat Dialog Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[80vh] rounded-3xl glass-panel shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-cyan-500/30 flex flex-col overflow-hidden backdrop-blur-xl bg-slate-900/95 text-slate-100"
          >
            {/* Window Header */}
            <div className="px-5 py-4 bg-slate-900/90 border-b border-slate-800/80 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-600 to-purple-600 p-[2px] shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                  <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
                    <FiZap className="w-5 h-5 text-cyan-400 animate-pulse" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white tracking-wide">MangalAI Agent</h4>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-semibold border border-emerald-500/30 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      ONLINE
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono">Portfolio Intelligence Engine</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={resetChat}
                  title="Reset Conversation"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <FiRotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close Assistant"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs sm:text-sm font-sans scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.sender === "agent" && (
                    <div className="w-7 h-7 rounded-lg bg-blue-600/30 border border-blue-500/40 text-cyan-400 shrink-0 flex items-center justify-center mt-1">
                      <FiCpu className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[82%] flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                    <div
                      className={`p-3.5 rounded-2xl leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-tr-none shadow-md"
                          : "bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-tl-none"
                      }`}
                    >
                      {renderFormattedText(msg.text)}

                      {/* Action Link if available */}
                      {msg.action && (
                        <a
                          href={msg.action.link}
                          onClick={() => setIsOpen(false)}
                          className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-cyan-300 font-mono text-[11px] border border-blue-500/40 transition-colors"
                        >
                          <span>{msg.action.label}</span>
                          <FiChevronRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <span className="text-[10px] text-slate-500 font-mono mt-1 px-1">
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.sender === "user" && (
                    <div className="w-7 h-7 rounded-lg bg-purple-600/30 border border-purple-500/40 text-purple-300 shrink-0 flex items-center justify-center mt-1">
                      <FiUser className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-2.5 items-center text-slate-400">
                  <div className="w-7 h-7 rounded-lg bg-blue-600/30 border border-blue-500/40 text-cyan-400 shrink-0 flex items-center justify-center">
                    <FiCpu className="w-4 h-4" />
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-800/90 border border-slate-700/60 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestions (Horizontal Scroll) */}
            {messages.length < 3 && !isTyping && (
              <div className="px-3 py-2 bg-slate-900/60 border-t border-slate-800/60 overflow-x-auto flex gap-1.5 no-scrollbar shrink-0">
                {suggestedQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(q)}
                    className="whitespace-nowrap px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-mono border border-slate-700/70 transition-all cursor-pointer hover:border-cyan-500/50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Chat Input Field */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-slate-900/95 border-t border-slate-800 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask MangalAI anything..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white disabled:opacity-40 hover:opacity-90 transition-all cursor-pointer shrink-0"
                aria-label="Send query"
              >
                <FiSend className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
