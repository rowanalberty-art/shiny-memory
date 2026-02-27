"use client";
import React from 'react';

interface Props {
  title: string;
  desc: string;
  accent?: string;
  icon?: React.ReactNode;
}

export default function AnimatedCard({ title, desc, accent, icon }: Props) {
  return (
    <div className="relative p-6 rounded-lg overflow-hidden bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-slate-700 transform transition hover:scale-105">
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-gradient-to-r from-purple-900/10 via-primary/5 to-transparent animate-twinkle" />
      <div className="relative flex items-start space-x-4">
        <div className={`w-12 h-12 flex items-center justify-center rounded-full text-white ${accent || 'bg-primary'}`}>
          {icon}
        </div>
        <div>
          <h4 className="font-semibold text-lg">{title}</h4>
          <p className="text-sm text-gray-300">{desc}</p>
        </div>
      </div>
    </div>
  );
}
