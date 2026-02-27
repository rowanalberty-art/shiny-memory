"use client";
import React from 'react';

export default function AnimatedBadge({ size = 48 }: { size?: number }) {
  const s = size;
  return (
    <div style={{ width: s, height: s }} className="inline-block">
      <svg width={s} height={s} viewBox="0 0 64 64" className="transform-gpu">
        <defs>
          <radialGradient id="bgrad" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="12" fill="url(#bgrad)" className="animate-pulse" />
        <g className="animate-spin-slow" style={{ transformOrigin: '32px 32px' }}>
          <circle cx="32" cy="12" r="2" fill="#F59E0B" />
          <circle cx="32" cy="52" r="1.5" fill="#9333EA" opacity="0.9" />
        </g>
      </svg>
    </div>
  );
}
