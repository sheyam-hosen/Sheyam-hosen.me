"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Zap,
  Brain,
  Globe,
  Layout,
  MapPin,
  CheckCircle2,
  Sparkles,
  Award,
  Layers,
  ArrowRight,
} from "lucide-react";
import { personalData, aboutHighlights } from "@/data/portfolioData";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5 text-cyan-400" />,
  Smartphone: <Smartphone className="w-5 h-5 text-blue-400" />,
  Zap: <Zap className="w-5 h-5 text-amber-400" />,
  Brain: <Brain className="w-5 h-5 text-indigo-400" />,
  Globe: <Globe className="w-5 h-5 text-sky-400" />,
  Layout: <Layout className="w-5 h-5 text-emerald-400" />,
};

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/50 border border-cyan-500/25 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Discover My Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">Me</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-zinc-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            &quot;{personalData.aboutText}&quot;
          </p>
        </div>

        {/* Balanced Two-Column About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          {/* LEFT COLUMN: Profile Image Card with High-Tech Frame */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="w-full max-w-sm rounded-3xl bg-[#071126]/90 border border-cyan-500/25 p-6 backdrop-blur-xl shadow-2xl relative overflow-hidden flex flex-col items-center">
              {/* Subtle top-right cyan glow */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-400/15 rounded-full blur-2xl pointer-events-none" />

              {/* Profile Image with 1:1 Aspect Ratio and Glowing Border */}
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 aspect-square rounded-2xl overflow-hidden mb-6 flex items-center justify-center p-1 bg-gradient-to-b from-cyan-400/30 to-blue-600/30">
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-zinc-950">
                  <Image
                    src={personalData.profileImage}
                    alt={personalData.name}
                    width={300}
                    height={300}
                    priority
                    className="w-full h-full aspect-square object-cover select-none"
                  />
                </div>
              </div>

              {/* Identity & Status */}
              <div className="w-full text-center pb-4 border-b border-blue-900/40">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {personalData.name}
                </h3>
                <p className="text-xs font-semibold text-cyan-400 mt-0.5">
                  {personalData.role}
                </p>
              </div>

              {/* Quick Details List */}
              <div className="w-full pt-4 space-y-2.5 text-xs text-zinc-300">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 font-medium">Location</span>
                  <span className="font-semibold text-white flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    {personalData.location}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 font-medium">Core Stack</span>
                  <span className="font-semibold text-white">Next.js &amp; React.js</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 font-medium">Availability</span>
                  <span className="font-semibold text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Open for Opportunities
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Honest Story of Junior Developer */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="space-y-5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-cyan-500/25 text-cyan-300 text-xs font-semibold">
                <Award className="w-4 h-4 text-cyan-400" />
                <span>Continuous Learner &amp; Dedicated Builder</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Building Modern, Responsive &amp; Intuitive Web Solutions
              </h3>

              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                I am an aspiring Full-Stack Developer and passionate Junior Frontend Developer from Bangladesh. Every day, I immerse myself in mastering modern React.js, Next.js App Router, TypeScript, and clean CSS architecture.
              </p>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                As a junior developer, I believe true growth comes from building genuine, working software. Rather than relying on simple tutorials, I tackle real-world problems: building full-stack fitness apps, interactive developer tool explorers, dynamic book catalog systems, and pixel-perfect conference portals.
              </p>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                My code is guided by principles of clarity, modularity, and strict TypeScript types. I am constantly eager to learn new tools, accept constructive feedback, and collaborate with teams to build meaningful products.
              </p>

              {/* Core Strengths Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                {[
                  "Clean Architecture & Type Safety",
                  "Mobile-First Responsive Layouts",
                  "Next.js App Router & SSR Mastery",
                  "RESTful API Integration & Async State",
                  "Continuous Learning Mindset",
                  "Rapid Prototyping with Tailwind CSS",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Contact Call to Action */}
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-[0_0_20px_rgba(56,189,248,0.35)] transition-all duration-300 active:scale-95"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={personalData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-500/60 transition-all duration-300 active:scale-95"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlight Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {aboutHighlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-[#071126]/75 border border-blue-500/15 hover:border-cyan-400/40 hover:bg-[#0a1838] transition-all duration-300 group shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-950/70 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all">
                {iconMap[item.icon] || <Sparkles className="w-5 h-5 text-cyan-400" />}
              </div>
              <h4 className="text-base font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
