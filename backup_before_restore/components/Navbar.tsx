"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  FileText,
  Download,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Terminal,
} from "lucide-react";
import { personalData } from "@/data/portfolioData";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeDropdown, setResumeDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);

      // Section spy
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-3 sm:py-4 transition-all duration-300">
      {/* Floating Pill Container */}
      <div
        className={`w-full max-w-6xl flex items-center justify-between rounded-full transition-all duration-300 px-4 sm:px-6 py-2.5 ${
          isScrolled
            ? "bg-[#060c1d]/90 backdrop-blur-xl border border-blue-500/30 shadow-[0_8px_32px_rgba(0,0,0,0.6),0_0_20px_rgba(59,130,246,0.15)]"
            : "bg-[#08122a]/70 backdrop-blur-lg border border-blue-500/20 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
        }`}
      >
        {/* Brand Logo */}
        <Link
          href="#home"
          className="group flex items-center gap-2.5 cursor-pointer"
          onClick={() => {
            setActiveSection("home");
            setMobileMenuOpen(false);
          }}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 via-cyan-500 to-indigo-600 p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-[0_0_15px_rgba(56,189,248,0.35)]">
            <div className="w-full h-full bg-[#050b18] rounded-full flex items-center justify-center font-mono font-bold text-xs tracking-wider text-cyan-300 group-hover:text-white transition-colors">
              <Terminal className="w-4 h-4 text-cyan-400" />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold tracking-tight text-sm sm:text-base text-white group-hover:text-cyan-300 transition-colors">
                {personalData.name}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </div>
            <span className="hidden sm:inline-block text-[10px] font-medium tracking-wide text-zinc-400">
              {personalData.role}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#030816]/60 border border-blue-500/15 backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                className={`relative px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-blue-950/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/30 to-cyan-500/30 border border-cyan-400/50 shadow-[0_0_15px_rgba(56,189,248,0.35)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Resume Dropdown / Action CTA */}
        <div className="hidden md:flex items-center gap-3 relative">
          <div className="relative">
            <button
              onClick={() => setResumeDropdown(!resumeDropdown)}
              onBlur={() => setTimeout(() => setResumeDropdown(false), 200)}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 hover:from-blue-500 hover:to-cyan-500 transition-all duration-200 shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] active:scale-95"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-200 ${
                  resumeDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {resumeDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2.5 w-52 rounded-2xl bg-[#070e22] border border-blue-500/30 shadow-2xl p-2 z-50 backdrop-blur-xl"
                >
                  <a
                    href={personalData.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-zinc-200 hover:text-white hover:bg-blue-600/20 transition-colors group"
                  >
                    <ExternalLink className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300" />
                    <div className="flex flex-col">
                      <span className="font-semibold">View Resume</span>
                      <span className="text-[10px] text-zinc-400">Open in browser</span>
                    </div>
                  </a>
                  <a
                    href={personalData.resumePdf}
                    download="Sheyam_Hosen_Resume.pdf"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-zinc-200 hover:text-white hover:bg-blue-600/20 transition-colors group"
                  >
                    <Download className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300" />
                    <div className="flex flex-col">
                      <span className="font-semibold">Download PDF</span>
                      <span className="text-[10px] text-zinc-400">Save to your device</span>
                    </div>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-zinc-300 hover:text-white bg-[#0a1530]/80 border border-blue-500/25 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown Card */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 md:hidden rounded-3xl bg-[#070e22]/95 border border-blue-500/30 p-5 shadow-2xl backdrop-blur-2xl z-50 flex flex-col gap-3"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => {
                      setActiveSection(item.href.substring(1));
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "text-white bg-blue-600/30 border border-cyan-400/40"
                        : "text-zinc-300 hover:bg-blue-950/40 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-blue-500/20 flex flex-col gap-2">
              <a
                href={personalData.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 shadow-md"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </a>
              <a
                href={personalData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-500/30"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
