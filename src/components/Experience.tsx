"use client";
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PORTFOLIO_DATA } from '@/constants/data';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section ref={ref} id="experience" className="py-24 bg-black px-4 relative border-t border-zinc-900/50">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center"><span className="text-xs uppercase tracking-widest text-blue-500 font-mono font-bold">03 // Experience</span><h2 className="text-3xl md:text-5xl font-bold text-white">Professional Journey.</h2></div>
        <div className="relative border-l border-zinc-800 ml-4 md:ml-32 space-y-12">
          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <motion.div key={idx} className="relative pl-8" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: idx * 0.2 }}>
              <div className="absolute -left-[17px] top-1 bg-black border border-zinc-700 p-1.5 rounded-full text-blue-400 z-10"><Briefcase size={14} /></div>
              <div className="md:absolute md:-left-36 md:top-1.5 text-zinc-500 font-mono text-xs">{exp.duration}</div>
              <div className="bg-zinc-950/40 border border-white/[0.04] p-6 rounded-xl">
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <p className="text-sm text-blue-400 font-medium mb-4">{exp.company}</p>
                <ul className="space-y-2 text-zinc-400 text-sm list-none pl-0">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="relative pl-4 before:content-['→'] before:absolute before:left-0 before:text-blue-500">{pt}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}