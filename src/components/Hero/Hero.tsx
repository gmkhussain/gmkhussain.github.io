import { motion } from "framer-motion";
import { useState } from "react";

const Hero = ({ data }: { data: any }) => {
  const [activeMode, setActiveMode] = useState<"individuals" | "businesses">("individuals");

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden bg-white pt-8 pb-16">

      {/* Decorative shapes */}
      {/* Left star */}
      <motion.div
        className="absolute left-4 top-16 sm:left-10 sm:top-20 pointer-events-none"
        animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M40 5 L47 30 L73 30 L52 47 L59 72 L40 57 L21 72 L28 47 L7 30 L33 30 Z"
            fill="url(#starGrad)" />
          <defs>
            <linearGradient id="starGrad" x1="0" y1="0" x2="80" y2="80">
              <stop offset="0%" stopColor="#9B30FF" />
              <stop offset="100%" stopColor="#6600FF" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Left diamond prism */}
      <motion.div
        className="absolute left-0 top-40 sm:left-6 sm:top-48 pointer-events-none"
        animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <svg width="70" height="90" viewBox="0 0 70 90" fill="none">
          <polygon points="35,0 70,35 35,90 0,35"
            fill="url(#prismGrad)" />
          <defs>
            <linearGradient id="prismGrad" x1="0" y1="0" x2="70" y2="90">
              <stop offset="0%" stopColor="#FF6B35" />
              <stop offset="30%" stopColor="#F7C59F" />
              <stop offset="60%" stopColor="#56CFE1" />
              <stop offset="100%" stopColor="#9B5DE5" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Right teal blob */}
      <motion.div
        className="absolute right-4 top-10 sm:right-12 sm:top-16 pointer-events-none"
        animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div
          className="w-16 h-16 sm:w-24 sm:h-24 rounded-full opacity-80"
          style={{ background: "radial-gradient(circle at 40% 40%, #56CFE1, #2EC4B6)" }}
        />
      </motion.div>

      {/* Right purple triangle */}
      <motion.div
        className="absolute right-2 top-36 sm:right-8 sm:top-44 pointer-events-none"
        animate={{ y: [0, 10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <svg width="56" height="64" viewBox="0 0 56 64" fill="none">
          <polygon points="28,0 56,64 0,64" fill="url(#triGrad)" />
          <defs>
            <linearGradient id="triGrad" x1="0" y1="0" x2="56" y2="64">
              <stop offset="0%" stopColor="#C77DFF" />
              <stop offset="100%" stopColor="#7B2FBE" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-3xl mx-auto">

        {/* Toggle pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-0 bg-gray-100 rounded-full p-1 mb-10"
        >
          <button
            onClick={() => setActiveMode("individuals")}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wide transition-all ${
              activeMode === "individuals"
                ? "bg-white text-violet-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            FOR DEVELOPERS
            {activeMode === "individuals" && (
              <span className="text-violet-500">⚡</span>
            )}
          </button>
          <button
            onClick={() => setActiveMode("businesses")}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wide transition-all ${
              activeMode === "businesses"
                ? "bg-white text-violet-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            FOR COMPANIES
          </button>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-2"
        >
          {activeMode === "individuals"
            ? "Code, Ship and Own your"
            : "Find, Hire and Empower your"}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: "italic",
            background: "linear-gradient(90deg, #6600FF, #C77DFF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {activeMode === "individuals" ? "Tech Career" : "Dev Team"}
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-gray-500 text-base sm:text-lg mb-8 max-w-md"
        >
          {activeMode === "individuals"
            ? "Start shipping full stack products and land your dream engineering role!"
            : "Source, screen, and hire top-tier full stack engineers with zero commission."}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="flex flex-col items-center gap-2"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-700 transition-colors text-base shadow-md"
          >
            Get Started
          </motion.button>
          <span className="text-gray-400 text-sm">It's Free</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
