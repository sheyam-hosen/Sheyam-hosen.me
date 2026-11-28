"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  Filter,
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { featuredProjects } from "@/data/portfolioData";

const filterOptions = ["All", "Next.js", "React.js", "TypeScript", "HTML & CSS"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? featuredProjects
      : featuredProjects.filter((p) => {
          if (activeFilter === "HTML & CSS") {
            return p.tags.some((t) => t.includes("HTML") || t.includes("CSS"));
          }
          if (activeFilter === "React.js") {
            return p.tags.some((t) => t.includes("React"));
          }
          return p.tags.some((t) =>
            t.toLowerCase().includes(activeFilter.toLowerCase())
          );
        });

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-blue-600/10 rounded-full blur-[170px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/50 border border-cyan-500/25 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Real Repositories &amp; Deployments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">Projects</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            Real-world web applications built with React, Next.js, TypeScript, and modern web tooling. Every project is backed by active GitHub repositories and genuine deployments.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterOptions.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? "text-white bg-gradient-to-r from-blue-600 to-cyan-600 shadow-[0_0_18px_rgba(56,189,248,0.4)]"
                    : "text-zinc-400 bg-[#071126]/80 border border-blue-500/20 hover:text-zinc-100 hover:border-cyan-400/40"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid: 3 columns on desktop, 2 columns on tablet, 1 column on mobile */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="rounded-3xl bg-[#071126]/90 border border-blue-500/20 overflow-hidden shadow-2xl backdrop-blur-xl hover:border-cyan-400/50 hover:shadow-[0_15px_35px_-10px_rgba(56,189,248,0.3)] transition-all duration-300 flex flex-col group"
              >
                {/* Image Preview Container */}
                <div
                  className="relative w-full h-48 sm:h-52 lg:h-56 overflow-hidden bg-[#040816]"
                  style={{ position: "relative" }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071126] via-[#071126]/25 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold bg-[#050e22]/90 backdrop-blur-md border border-cyan-400/40 text-cyan-200 shadow-md">
                      {project.badge || project.tags[0]}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-mono text-cyan-400 truncate max-w-[170px]">
                        {project.repoName}
                      </span>
                      <span className="text-[11px] text-zinc-400 font-medium whitespace-nowrap">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                      <span className="line-clamp-1">{project.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-1" />
                    </h3>

                    <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Features List */}
                    {project.features && project.features.length > 0 && (
                      <ul className="space-y-1 mb-4 text-[11px] sm:text-xs text-zinc-400">
                        {project.features.slice(0, 3).map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-1.5">
                            <span className="text-cyan-400 font-bold shrink-0">✓</span>
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-medium bg-blue-950/60 text-cyan-300 border border-blue-500/25"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons: GitHub & Live Demo */}
                  <div className="pt-4 border-t border-blue-900/30 flex items-center gap-3">
                    {/* GitHub Button */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-zinc-200 bg-[#050e22] border border-blue-500/25 hover:border-cyan-400 hover:text-white hover:bg-blue-950/50 transition-all duration-200 active:scale-95"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>Code</span>
                    </a>

                    {/* Live Demo Button (Only if real live URL exists) */}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-[0_0_15px_rgba(56,189,248,0.35)] transition-all duration-200 active:scale-95"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-medium text-zinc-500 bg-[#040816]/60 border border-blue-900/20 cursor-default">
                        Repo Available
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
