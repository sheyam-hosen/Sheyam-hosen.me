"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  FolderKanban,
  Send,
  FileText,
  Download,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from "@/components/Icons";
import { personalData } from "@/data/portfolioData";

// Dynamically import the 3D Physics Lanyard component with SSR disabled
const Lanyard = dynamic(() => import("@/components/Lanyard"), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center justify-center w-full h-[540px]">
      <div className="w-10 h-28 bg-blue-800/40 border-x-2 border-cyan-400/30 animate-pulse" />
      <div className="w-64 h-96 rounded-3xl bg-[#07132c]/60 border-2 border-cyan-400/30 animate-pulse" />
    </div>
  ),
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-cyan-600/15 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Two-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Text, Intro, Buttons & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/50 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium mb-5 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Frontend &amp; Full-Stack Roles</span>
            </div>

            {/* Welcome Greeting */}
            <p className="text-sm sm:text-base font-semibold tracking-wider text-cyan-400 uppercase mb-2">
              Hi, I&apos;m
            </p>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-3">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">
                Mohammad Sheyam Hosen
              </span>
            </h1>

            {/* Role & Subtitle */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-zinc-200 mb-2">
              Junior Frontend Developer
            </h2>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-cyan-300/80 mb-6">
              ✦ Junior Frontend Developer | Aspiring Full-Stack Developer ✦
            </p>

            {/* Professional Introduction */}
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl mb-8">
              &quot;I am a passionate Junior Frontend Developer from Bangladesh, continuously learning modern web technologies and building production-ready web applications with React, Next.js, and TypeScript.&quot;
            </p>

            {/* Action Buttons */}
            <div className="w-full flex flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start mb-8">
              {/* View Projects */}
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 hover:from-blue-500 hover:to-cyan-500 shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all duration-300 active:scale-95 group"
              >
                <FolderKanban className="w-4 h-4 text-cyan-200 group-hover:scale-110 transition-transform" />
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Contact Me */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-zinc-200 bg-[#07132c]/90 border border-blue-500/30 hover:border-cyan-400 hover:text-white hover:bg-blue-950/60 transition-all duration-300 active:scale-95"
              >
                <Send className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>

              {/* Download CV */}
              <a
                href={personalData.resumePdf}
                download="Sheyam_Hosen_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-medium text-xs sm:text-sm text-zinc-300 bg-[#071026]/70 border border-blue-500/20 hover:border-cyan-400/50 hover:text-cyan-300 transition-all duration-300 active:scale-95"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download CV</span>
              </a>

              {/* WhatsApp Button */}
              <a
                href={personalData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-500/70 hover:bg-emerald-900/40 shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all duration-300 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-4 pt-4 border-t border-blue-900/30">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Find Me:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={personalData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-[#08122c]/80 border border-blue-500/25 text-zinc-300 hover:text-white hover:border-cyan-400 hover:bg-blue-900/40 transition-all duration-200"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-[#08122c]/80 border border-blue-500/25 text-zinc-300 hover:text-[#0077b5] hover:border-[#0077b5]/50 hover:bg-[#0077b5]/15 transition-all duration-200"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personalData.email}`}
                  className="p-2.5 rounded-full bg-[#08122c]/80 border border-blue-500/25 text-zinc-300 hover:text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-950/30 transition-all duration-200"
                  aria-label="Send Email"
                >
                  <Send className="w-4 h-4" />
                </a>
                <a
                  href={personalData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-[#08122c]/80 border border-blue-500/25 text-zinc-300 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-950/30 transition-all duration-200"
                  aria-label="WhatsApp Contact"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Interactive 3D Developer ID Card on Flexible Lanyard with Rapier Physics */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col items-center justify-center relative w-full overflow-visible">
            <Lanyard />
          </div>
        </div>
      </div>
    </section>
  );
}
