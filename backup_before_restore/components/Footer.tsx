"use client";

import React from "react";
import Link from "next/link";
import {
  Mail,
  MessageCircle,
  ArrowUp,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from "@/components/Icons";
import { personalData } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#02050f] border-t border-blue-500/15 pt-16 pb-12 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-blue-900/30">
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link href="#home" className="flex items-center gap-3 mb-4 group cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 via-cyan-500 to-indigo-600 p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-[0_0_15px_rgba(56,189,248,0.35)]">
                <div className="w-full h-full bg-[#050b18] rounded-full flex items-center justify-center font-mono font-bold text-xs tracking-wider text-cyan-300">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <div>
                <span className="font-bold text-base text-white tracking-tight block">
                  {personalData.name}
                </span>
                <span className="text-xs text-cyan-400 font-medium block">
                  {personalData.role}
                </span>
              </div>
            </Link>

            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-sm mb-6">
              Passionate Junior Frontend Developer specializing in React.js, Next.js, and TypeScript. Committed to crafting high-performance, user-friendly digital experiences.
            </p>

            <a
              href={personalData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-500/60 hover:bg-emerald-900/40 transition-all shadow-md active:scale-95"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300 mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {["Home", "About", "Skills", "Projects", "Education", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-zinc-400 hover:text-cyan-300 transition-colors inline-block py-0.5"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Channels & Contact Links */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300 mb-4">
              Connect With Me
            </h4>
            <div className="flex flex-wrap gap-3 mb-6">
              <a
                href={personalData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-[#071126] border border-blue-500/25 text-zinc-300 hover:text-white hover:border-cyan-400 hover:bg-blue-900/40 transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-[#071126] border border-blue-500/25 text-zinc-300 hover:text-[#0077b5] hover:border-[#0077b5]/50 hover:bg-[#0077b5]/15 transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                className="p-2.5 rounded-full bg-[#071126] border border-blue-500/25 text-zinc-300 hover:text-cyan-300 hover:border-cyan-400 hover:bg-cyan-950/30 transition-all"
                aria-label="Email Me"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={personalData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-[#071126] border border-emerald-500/25 text-zinc-300 hover:text-emerald-400 hover:border-emerald-500 hover:bg-emerald-950/30 transition-all"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs text-zinc-400">
              Email:{" "}
              <a
                href={`mailto:${personalData.email}`}
                className="text-cyan-300 hover:underline"
              >
                {personalData.email}
              </a>
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              WhatsApp:{" "}
              <a
                href={personalData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline"
              >
                {personalData.whatsappNumber}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>
            &copy; 2026 {personalData.name}. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#071126] border border-blue-500/20 text-zinc-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
