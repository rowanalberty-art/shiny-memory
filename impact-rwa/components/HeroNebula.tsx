"use client";
import React from 'react';

export default function HeroNebula() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-20 opacity-80">
      <svg className="w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="g1" cx="30%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="g2" cx="80%" cy="70%" r="60%">
            <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#1E40AF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g1)" style={{ animation: 'nebula 20s linear infinite' } as React.CSSProperties} />
        <rect width="100%" height="100%" fill="url(#g2)" style={{ animation: 'nebula 25s linear infinite reverse' } as React.CSSProperties} />
        <g opacity="0.6">
          <circle cx="120" cy="60" r="2" fill="#fff" className="animate-[twinkle_3s_ease-in-out_infinite]" />
          <circle cx="400" cy="90" r="1.4" fill="#fff" className="animate-[twinkle_3s_ease-in-out_infinite]" />
          <circle cx="700" cy="40" r="1.2" fill="#fff" className="animate-[twinkle_3s_ease-in-out_infinite]" />
        </g>
      </svg>
    </div>
  );
}
