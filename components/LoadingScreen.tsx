"use client";

import React, { useState, useEffect } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isGone, setIsGone] = useState(false);

  useEffect(() => {
    // Smooth progress counter from 0 to 100
    const startTime = Date.now();
    const duration = 1200; // 1.2 seconds total loading animation

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progressFraction = Math.min(elapsed / duration, 1);

      // Easing: easeOutCubic
      const easedProgress = Math.round(
        (1 - Math.pow(1 - progressFraction, 3)) * 100
      );
      setProgress(easedProgress);

      if (progressFraction >= 1) {
        clearInterval(timer);
        setTimeout(() => {
          setIsLoaded(true);
          setTimeout(() => {
            setIsGone(true);
          }, 600); // Allow fade-out animation to finish
        }, 150);
      }
    }, 20);

    // Safety fallback: never leave user stuck under any circumstances
    const safetyTimer = setTimeout(() => {
      setProgress(100);
      setIsLoaded(true);
      setTimeout(() => setIsGone(true), 400);
    }, 2500);

    return () => {
      clearInterval(timer);
      clearTimeout(safetyTimer);
    };
  }, []);

  if (isGone) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#02040a] transition-all duration-700 ease-in-out ${
        isLoaded
          ? "opacity-0 pointer-events-none scale-105 filter blur-sm"
          : "opacity-100 pointer-events-auto"
      }`}
      aria-hidden={isLoaded}
    >
      {/* Background ambient cosmic glow */}
      <div className="absolute w-[450px] h-[450px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Center Percentage Display */}
      <div className="flex flex-col items-center justify-center select-none px-4">
        <div className="flex items-baseline">
          <span className="text-7xl sm:text-8xl md:text-9xl font-black font-mono tracking-tighter text-white drop-shadow-[0_0_30px_rgba(56,189,248,0.45)]">
            {progress}
          </span>
          <span className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono text-cyan-400 ml-1.5 drop-shadow-[0_0_20px_rgba(56,189,248,0.6)]">
            %
          </span>
        </div>

        {/* Thin Horizontal Progress Bar */}
        <div className="w-60 sm:w-72 md:w-80 h-1 sm:h-1.5 rounded-full bg-[#07132e] border border-blue-500/30 overflow-hidden mt-6 mb-4 relative shadow-[0_0_15px_rgba(56,189,248,0.2)]">
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-500 rounded-full transition-all duration-75 ease-out shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Elegant typography caption */}
        <p className="text-[10px] sm:text-xs font-mono font-medium text-cyan-300/80 tracking-[0.25em] uppercase">
          INITIALIZING SHEYAM.DEV
        </p>
      </div>
    </div>
  );
}

