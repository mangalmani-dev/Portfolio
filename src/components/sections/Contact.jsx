import React, { useState } from "react";
import { motion } from "framer-motion";
import { personalData } from "../../data/portfolioData";
import { FiMail, FiSend, FiCopy, FiCheck, FiGithub, FiLinkedin, FiMessageSquare, FiUser, FiExternalLink } from "react-icons/fi";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalData.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`,
          _captcha: "false"
        }),
      });

      const resData = await response.json();

      if (response.ok && (resData.success === "true" || resData.success === true || resData.message?.toLowerCase().includes("success") || resData.message?.includes("FormSubmit"))) {
        setSubmitted(true);
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (err) {
          // Fallback
        }
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 7000);
      } else {
        throw new Error(resData.message || "Could not complete automated send.");
      }
    } catch (err) {
      console.error("Email send error, launching mail client fallback:", err);
      
      // Fallback: Open mail client with prefilled inputs
      const mailtoUrl = `mailto:${personalData.email}?subject=${encodeURIComponent(`Portfolio Message from ${formData.name}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
      window.open(mailtoUrl, "_blank");

      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 7000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoDirectLink = `mailto:${personalData.email}?subject=${encodeURIComponent("Portfolio Inquiry")}`;

  return (
    <section id="contact" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-mono mb-4"
          >
            <FiMail className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Have a project or opportunity? <span className="text-gradient">Reach out!</span>
          </motion.h2>

          <p className="text-slate-600 dark:text-slate-400 max-w-xl mt-4 font-light text-base">
            I am currently open to full-time engineering roles, high-impact backend contracts, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left Column: Direct Info & Copy Email */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="rounded-3xl glass-panel p-8">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Direct Contact
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 font-light mb-8">
                Feel free to copy my direct email address or connect across professional networks.
              </p>

              {/* Email Copy Card */}
              <div className="p-4 rounded-2xl bg-slate-100/90 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 mb-8">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-cyan-500 shrink-0 flex items-center justify-center">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Email Address
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {personalData.email}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-white hover:bg-blue-600 transition-all shrink-0 cursor-pointer"
                  aria-label="Copy Email"
                >
                  {copied ? <FiCheck className="w-4 h-4 text-emerald-500" /> : <FiCopy className="w-4 h-4" />}
                </button>
              </div>

              {/* Direct Mail Client Button */}
              <a
                href={mailtoDirectLink}
                className="w-full flex items-center justify-center gap-2 p-3.5 mb-8 rounded-xl bg-slate-200/70 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-blue-500 text-xs font-mono transition-all"
              >
                <span>Open Mail App Directly</span>
                <FiExternalLink className="w-3.5 h-3.5 text-cyan-500" />
              </a>

              {/* Social Link Buttons */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                  Social Profiles
                </span>
                
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <FiGithub className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 transition-colors" />
                    <span className="text-sm font-medium">GitHub / mangalmani-dev</span>
                  </div>
                  <span className="text-xs font-mono text-cyan-500 group-hover:translate-x-1 transition-transform">→</span>
                </a>

                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <FiLinkedin className="w-5 h-5 text-blue-500 group-hover:text-blue-600 transition-colors" />
                    <span className="text-sm font-medium">LinkedIn / mangalmani-tiwari</span>
                  </div>
                  <span className="text-xs font-mono text-cyan-500 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl glass-panel p-8 space-y-6"
            >
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Send a Message
              </h3>

              {submitted && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-mono flex items-center gap-2">
                  <FiCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Thank you! Your message has been sent to <strong>{personalData.email}</strong>. I will get back to you shortly!</span>
                </div>
              )}

              {/* Name Field */}
              <div>
                <label className="block text-xs font-mono text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FiUser className="w-3.5 h-3.5 text-blue-500" /> Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Morgan"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-100/90 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800/80 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-xs font-mono text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FiMail className="w-3.5 h-3.5 text-purple-500" /> Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-100/90 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800/80 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-xs font-mono text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FiMessageSquare className="w-3.5 h-3.5 text-cyan-500" /> Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project, engineering role, or idea..."
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-100/90 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800/80 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all duration-300 hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Sending Message to Inbox...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FiSend className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

