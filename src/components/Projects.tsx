"use client";
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PORTFOLIO_DATA } from '@/constants/data';
import { Card } from './ui/Card';
import { Folder, Database, Cpu, Layout } from 'lucide-react';

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const featuredProject = PORTFOLIO_DATA.projects.find(p => p.featured);
  const secondaryProjects = PORTFOLIO_DATA.projects.filter(p => !p.featured);

  return (
    <section ref={ref} id="projects" className="py-24 bg-black px-4 relative border-t border-zinc-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16"><span className="text-xs uppercase tracking-widest text-blue-500 font-mono font-bold">04 // Portfolio</span><h2 className="text-3xl md:text-5xl font-bold text-white">Featured Implementations.</h2></div>
        
        {featuredProject && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="mb-12">
            <Card className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 border-blue-500/20">
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-mono font-bold text-blue-400 block mb-2">{featuredProject.subtitle}</span>
                  <h3 className="text-2xl md:text-4xl font-black text-white mb-4">{featuredProject.title}</h3>
                  <ul className="space-y-2 mb-6">
                    {featuredProject.features.map((f, i) => (
                      <li key={i} className="text-xs text-zinc-300 font-mono flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> {f}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {featuredProject.tech.map((t, i) => (
                    <span key={i} className="text-[11px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20 px-2.5 py-1 rounded">{t}</span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-7 bg-zinc-950/60 rounded-xl p-6 border border-zinc-800 flex flex-col justify-center min-h-[250px]">
                <div className="flex flex-col md:flex-row items-center justify-around gap-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg text-center w-28"><Folder size={18} className="text-amber-400 mx-auto mb-1" /><span className="text-[11px] font-mono text-white block">YouTube API</span></div>
                  <div className="hidden md:block text-zinc-600">➔</div>
                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg text-center w-28"><Cpu size={18} className="text-blue-400 mx-auto mb-1" /><span className="text-[11px] font-mono text-white block">Gemini Pro</span></div>
                  <div className="hidden md:block text-zinc-600">➔</div>
                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg text-center w-28"><Database size={18} className="text-emerald-400 mx-auto mb-1" /><span className="text-[11px] font-mono text-white block">FAISS DB</span></div>
                  <div className="hidden md:block text-zinc-600">➔</div>
                  <div className="p-3 bg-blue-950/40 border border-blue-800/60 rounded-lg text-center w-28"><Layout size={18} className="text-blue-400 mx-auto mb-1" /><span className="text-[11px] font-mono text-white block">Streamlit UX</span></div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryProjects.map((project, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: idx * 0.1 }}>
              <Card className="flex flex-col justify-between h-full space-y-6">
                <div>
                  <h4 className="text-lg font-bold text-white mb-4">{project.title}</h4>
                  <ul className="space-y-1.5 mb-6">
                    {project.features.map((feat, fIdx) => (
                      <li key={fIdx} className="text-zinc-400 text-xs flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-zinc-700" /> {feat}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.tech.map((t, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded">{t}</span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}