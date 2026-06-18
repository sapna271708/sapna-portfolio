"use client";
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PORTFOLIO_DATA } from '@/constants/data';
import { Card } from './ui/Card';

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section ref={ref} id="skills" className="py-24 bg-black relative px-4 border-t border-zinc-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 space-y-2">
          <span className="text-xs uppercase tracking-widest text-blue-500 font-mono font-bold">02 // Capabilities</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Technical Architecture.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.skills.map((group, groupIdx) => {
            const Icon = group.icon;
            return (
              <Card key={groupIdx} className="flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><Icon size={18} /></div>
                    <h3 className="text-xs font-bold tracking-widest text-zinc-300 uppercase font-mono">{group.category}</h3>
                  </div>
                  <div className="space-y-4">
                    {group.skills.map((skill, skillIdx) => (
                      <div key={skillIdx} className="space-y-1.5">
                        <div className="flex justify-between text-xs"><span className="text-zinc-400">{skill.name}</span><span className="text-zinc-600 font-mono">{skill.level}%</span></div>
                        <div className="w-full h-[3px] bg-zinc-900 rounded-full overflow-hidden">
                          <motion.div className="h-full bg-gradient-to-r from-blue-500 to-indigo-400" initial={{ width: 0 }} animate={inView ? { width: `${skill.level}%` } : {}} transition={{ duration: 1.2 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}