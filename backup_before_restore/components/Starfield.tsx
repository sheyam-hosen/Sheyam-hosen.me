"use client";

import React, { useEffect, useState } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

export default function Starfield() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Generate deterministic twinkling stars client-side
    const starList: Star[] = [];
    const count = 75;
    for (let i = 0; i < count; i++) {
      starList.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.7 + 0.3,
        duration: Math.random() * 4 + 2,
        delay: Math.random() * 5,
      });
    }
    setStars(starList);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-20">
      {/* Deep Space Background Gradients */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Cosmic Nebula Glows */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[160px] animate-pulse-glow" />
      <div className="absolute top-1/3 -right-40 w-[650px] h-[650px] bg-cyan-600/10 rounded-full blur-[180px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="absolute -bottom-40 left-1/3 w-[700px] h-[700px] bg-indigo-600/10 rounded-full blur-[170px] animate-pulse-glow" style={{ animationDelay: "4s" }} />

      {/* Subtle Space Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Twinkling Star Points */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-white transition-opacity"
          style={{
            top: `${star.y}%`,
            left: `${star.x}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: `0 0 ${star.size * 2}px rgba(147, 197, 253, 0.8)`,
            animation: `twinkle ${star.duration}s ease-in-out infinite ${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

