"use client";
import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <main className="relative min-h-screen bg-black text-white">
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-teal-400 z-50 origin-left" style={{ scaleX }} />
      <header className="fixed top-0 w-full z-40 bg-black/40 backdrop-blur-md border-b border-white/[0.03] px-6 py-4 flex justify-between items-center">
        <span className="font-mono text-xs font-bold tracking-wider text-white">SP // ANALYTICS</span>
        <nav className="hidden sm:flex gap-6 text-[11px] font-mono tracking-widest text-zinc-400 uppercase">
          <a href="#about" className="hover:text-white transition-colors">Background</a>
          <a href="#skills" className="hover:text-white transition-colors">Stack</a>
          <a href="#experience" className="hover:text-white transition-colors">Timeline</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Connect</a>
        </nav>
      </header>

      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />

      <footer className="py-8 bg-black text-center text-[10px] font-mono text-zinc-600 border-t border-zinc-950">
        © {new Date().getFullYear()} SAPNA PRAJAPAT. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}