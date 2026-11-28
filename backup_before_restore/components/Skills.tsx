"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Sparkles,
  Server,
  Wrench,
  Check,
  Layers,
} from "lucide-react";
import { skillCategories } from "@/data/portfolioData";

// Clean custom SVG icons for tech logos ensuring crisp, authentic rendering
const techLogos: Record<string, React.ReactNode> = {
  "React.js": (
    <svg className="w-8 h-8 text-[#61DAFB]" viewBox="0 0 115.3 100" fill="currentColor">
      <ellipse cx="57.65" cy="50.5" rx="16.5" ry="42.5" fill="none" stroke="currentColor" strokeWidth="4.5" transform="rotate(30 57.65 50.5)" />
      <ellipse cx="57.65" cy="50.5" rx="16.5" ry="42.5" fill="none" stroke="currentColor" strokeWidth="4.5" transform="rotate(90 57.65 50.5)" />
      <ellipse cx="57.65" cy="50.5" rx="16.5" ry="42.5" fill="none" stroke="currentColor" strokeWidth="4.5" transform="rotate(150 57.65 50.5)" />
      <circle cx="57.65" cy="50.5" r="7.5" fill="currentColor" />
    </svg>
  ),
  "Next.js": (
    <svg className="w-8 h-8 text-white" viewBox="0 0 180 180" fill="none">
      <circle cx="90" cy="90" r="85" fill="#060c1d" stroke="rgba(56,189,248,0.4)" strokeWidth="4" />
      <path d="M127 130L71 58H58V122H70V77L119 138C122 135 125 133 127 130Z" fill="url(#nextG1)" />
      <path d="M110 58H122V104L110 88V58Z" fill="url(#nextG2)" />
      <defs>
        <linearGradient id="nextG1" x1="68" y1="62" x2="120" y2="132" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
        <linearGradient id="nextG2" x1="116" y1="58" x2="116" y2="104" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="transparent" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  ),
  TypeScript: (
    <div className="w-8 h-8 rounded-lg bg-[#3178C6] flex items-center justify-center font-bold text-white text-xs shadow-md">
      TS
    </div>
  ),
  "JavaScript (ES6+)": (
    <div className="w-8 h-8 rounded-lg bg-[#F7DF1E] flex items-center justify-center font-bold text-black text-xs shadow-md">
      JS
    </div>
  ),
  "Responsive Design": (
    <svg className="w-8 h-8 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="16" height="12" x="2" y="3" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <rect width="6" height="8" x="16" y="13" rx="1" fill="#060c1d" />
    </svg>
  ),
  "Tailwind CSS": (
    <svg className="w-8 h-8 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
    </svg>
  ),
  HTML5: (
    <div className="w-8 h-8 rounded-lg bg-[#E34F26] flex items-center justify-center font-bold text-white text-xs shadow-md">
      HTML
    </div>
  ),
  CSS3: (
    <div className="w-8 h-8 rounded-lg bg-[#1572B6] flex items-center justify-center font-bold text-white text-xs shadow-md">
      CSS
    </div>
  ),
  Vite: (
    <svg className="w-8 h-8 text-[#BD34FE]" viewBox="0 0 32 32" fill="currentColor">
      <path d="M29.6 4.3L16.8 28.5c-.3.6-1.2.6-1.5 0L2.4 4.3c-.4-.7.1-1.5.9-1.5h25.4c.8 0 1.3.8.9 1.5z" />
      <path d="M19.4 3.5l-6.8 12.8 3.8.8-3.4 6.8 9.5-12.8-4.2-.8 3.1-6.8z" fill="#FFD62E" />
    </svg>
  ),
  "Node.js": (
    <svg className="w-8 h-8 text-[#5FA04E]" viewBox="0 0 32 32" fill="currentColor">
      <path d="M16 2.3l12.1 7v14l-12.1 7-12.1-7v-14l12.1-7z" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M16 8.5v15M16 16l6-3.5M16 16l-6-3.5" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  ),
  "REST APIs": (
    <div className="w-8 h-8 rounded-lg bg-blue-950/70 border border-cyan-400/50 flex items-center justify-center font-mono font-bold text-cyan-300 text-[10px]">
      API
    </div>
  ),
  Git: (
    <svg className="w-8 h-8 text-[#F05032]" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.6 10.9L13.1 2.4c-.6-.6-1.5-.6-2.1 0L8.9 4.5l3.2 3.2c.7-.2 1.5 0 2 .5.6.6.7 1.4.5 2.1l3.1 3.1c.7-.2 1.5 0 2.1.5.8.8.8 2.1 0 2.9s-2.1.8-2.9 0c-.6-.6-.7-1.4-.5-2.1l-2.9-2.9v5.2c.2.2.3.5.3.8 0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2c0-.8.4-1.5 1-1.9v-5.4c-.6-.4-1-1.1-1-1.9 0-.4.1-.7.3-1L6.4 7 2.4 11c-.6.6-.6 1.5 0 2.1l8.5 8.5c.6.6 1.5.6 2.1 0l8.6-8.6c.6-.6.6-1.5 0-2.1z" />
    </svg>
  ),
  GitHub: (
    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  ),
  "VS Code": (
    <svg className="w-8 h-8 text-[#007ACC]" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.27a1 1 0 0 0 0 1.46l3.81 3.27-3.81 3.27a1 1 0 0 0 0 1.46l1.322 1.21a.999.999 0 0 0 1.276.058l4.12-3.128 9.46 8.63a1.49 1.49 0 0 0 1.704.29l4.94-2.377A1.5 1.5 0 0 0 24 19.985V4.015a1.5 1.5 0 0 0-.85-1.428z" />
    </svg>
  ),
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const allSkills = skillCategories.flatMap((c) => c.skills);

  const displayedSkills =
    activeCategory === "All"
      ? allSkills
      : allSkills.filter((s) => s.category.toLowerCase().includes(activeCategory.toLowerCase()));

  const categories = ["All", "Frameworks", "Core Frontend", "Tools"];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-cyan-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/50 border border-cyan-500/25 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Skills &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">Technologies</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-zinc-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            My core technical toolset for building fast, type-safe, and visually polished modern web applications.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? "text-white bg-gradient-to-r from-blue-600 to-cyan-600 shadow-[0_0_18px_rgba(56,189,248,0.4)]"
                    : "text-zinc-400 bg-[#071126]/80 border border-blue-500/20 hover:text-white hover:border-cyan-400/40"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          <AnimatePresence>
            {displayedSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="p-5 rounded-2xl bg-[#071126]/85 border border-blue-500/15 hover:border-cyan-400/50 hover:bg-[#0a1838] transition-all duration-300 flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 rounded-xl bg-[#040816] border border-blue-500/25 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-400/50 transition-all shadow-inner">
                      {techLogos[skill.name] || (
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                          {skill.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-950/40 border border-cyan-400/30 text-cyan-300">
                      {skill.level}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>

                  <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                    {skill.highlight || skill.category}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-blue-900/30 flex items-center justify-between text-[10px] text-zinc-500">
                  <span>{skill.category}</span>
                  <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    ★
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
