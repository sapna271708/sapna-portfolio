import React from 'react';
import { GlowEffect } from './GlowEffect';

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <GlowEffect className={`rounded-xl border border-white/[0.08] bg-black/40 backdrop-blur-xl p-6 shadow-2xl transition-all duration-300 hover:border-blue-500/30 ${className}`}>
      {children}
    </GlowEffect>
  );
}