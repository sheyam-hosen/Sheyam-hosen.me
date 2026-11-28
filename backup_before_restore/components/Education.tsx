"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Calendar,
  Award,
  MapPin,
  Sparkles,
  BookOpen,
  Code2,
  FolderGit2,
  Trophy,
  Play,
  Pause,
  Music,
  Volume2,
} from "lucide-react";
import { educationHistory } from "@/data/portfolioData";

export default function Education() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/50 border border-cyan-500/25 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Milestones &amp; Commitment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Education &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">Qualifications</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-zinc-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            Verified academic milestones and continuous technical self-education in modern full-stack web software engineering.
          </p>
        </div>

        {/* 3 Metric Highlight Boxes (Inspired by Reference Video 00:20) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-16 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="p-6 rounded-2xl bg-[#071126]/85 border border-cyan-500/25 flex flex-col items-center text-center shadow-lg group hover:border-cyan-400/50 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-950/80 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mb-3 group-hover:scale-110 transition-transform">
              <FolderGit2 className="w-6 h-6" />
            </div>
            <span className="text-3xl font-extrabold text-white tracking-tight mb-1">
              6+
            </span>
            <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1">
              Real GitHub Projects
            </span>
            <span className="text-[11px] text-zinc-400">
              DevConf, DevStack, Book Vibe, FitLog &amp; more
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-6 rounded-2xl bg-[#071126]/85 border border-cyan-500/25 flex flex-col items-center text-center shadow-lg group hover:border-cyan-400/50 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-950/80 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mb-3 group-hover:scale-110 transition-transform">
              <Code2 className="w-6 h-6" />
            </div>
            <span className="text-3xl font-extrabold text-white tracking-tight mb-1">
              8+
            </span>
            <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1">
              Core Technologies
            </span>
            <span className="text-[11px] text-zinc-400">
              React, Next.js, TypeScript, Tailwind &amp; REST APIs
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="p-6 rounded-2xl bg-[#071126]/85 border border-cyan-500/25 flex flex-col items-center text-center shadow-lg group hover:border-cyan-400/50 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-950/80 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mb-3 group-hover:scale-110 transition-transform">
              <Trophy className="w-6 h-6" />
            </div>
            <span className="text-3xl font-extrabold text-white tracking-tight mb-1">
              100%
            </span>
            <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1">
              Committed to Growth
            </span>
            <span className="text-[11px] text-zinc-400">
              Active daily coding, learning, and code reviews
            </span>
          </motion.div>
        </div>

        {/* Education Timeline Cards */}
        <div className="max-w-3xl mx-auto relative mb-16">
          {/* Vertical Glowing Timeline Line */}
          <div className="absolute top-0 bottom-0 left-6 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-blue-500 via-cyan-400 to-transparent" />

          {educationHistory.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 pl-14 sm:pl-0"
            >
              {/* Timeline Center Node */}
              <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#050e24] border-2 border-cyan-400 shadow-[0_0_15px_rgba(56,189,248,0.5)] flex items-center justify-center z-10">
                <GraduationCap className="w-5 h-5 text-cyan-300" />
              </div>

              {/* Education Card */}
              <div className="w-full sm:w-[calc(50%-36px)] sm:ml-auto p-6 sm:p-7 rounded-3xl bg-[#071126]/90 border border-blue-500/20 backdrop-blur-xl shadow-xl hover:border-cyan-400/40 hover:shadow-[0_10px_30px_-10px_rgba(56,189,248,0.25)] transition-all duration-300 group">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-950/50 border border-cyan-400/30 text-cyan-300">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Timeline: {edu.year}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-950/40 border border-emerald-500/30 text-emerald-400">
                    <Award className="w-3 h-3" />
                    <span>{edu.result}</span>
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                  {edu.degree}
                </h3>

                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-cyan-400 mb-3">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    {edu.institution}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    {edu.location}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">
                  {edu.description}
                </p>

                {edu.verifiedBadges && edu.verifiedBadges.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-blue-900/30">
                    {edu.verifiedBadges.map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-blue-950/50 border border-cyan-500/25 text-cyan-300"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Coding Music Card (Inspired by Video 00:21) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto rounded-3xl bg-gradient-to-r from-[#07132e] via-[#091b3d] to-[#07132e] border border-cyan-500/30 p-6 sm:p-7 shadow-[0_15px_35px_rgba(0,0,0,0.6),0_0_25px_rgba(56,189,248,0.2)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
              <Music className="w-4 h-4 text-cyan-400" />
              <span>Coding Vibes • A little music. A lot of ideas.</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[11px] font-mono text-emerald-300">Live Focus</span>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-4">
            {/* Play / Pause Toggle Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all active:scale-95"
              aria-label={isPlaying ? "Pause music" : "Play music"}
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
            </button>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white">
                    Deep Focus (Lofi Beats)
                  </h4>
                  <p className="text-xs text-cyan-300/80">Chillhop Music • Coding Session</p>
                </div>
                {/* Dynamic Sound Equalizer Waveform Bars */}
                <div className="flex items-end gap-1 h-6">
                  <span className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-bar-1" : "h-1.5"}`} />
                  <span className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-bar-2" : "h-2"}`} />
                  <span className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-bar-3" : "h-1"}`} />
                  <span className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-bar-4" : "h-2.5"}`} />
                  <span className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-bar-5" : "h-1.5"}`} />
                </div>
              </div>
            </div>
          </div>

          {/* Track Progress Bar */}
          <div className="space-y-1">
            <div className="w-full h-1.5 rounded-full bg-blue-950/80 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full w-2/3" />
            </div>
            <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono">
              <span>2:15</span>
              <span>3:30</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
