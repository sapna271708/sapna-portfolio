"use client";
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PORTFOLIO_DATA } from '../constants/data';
import { Card } from './ui/Card';

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} id="about" className="py-24 bg-black relative px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-widest text-blue-500 font-mono font-bold">01 // Background</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Engineering Insights From Complex Matrices.</h2>
            <p className="text-zinc-400 leading-relaxed text-lg">{PORTFOLIO_DATA.profile.bio}</p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {PORTFOLIO_DATA.stats.map((stat, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: idx * 0.15 }}>
                <Card className="flex items-center justify-between">
                  <div>
                    <p className="text-zinc-500 text-xs tracking-wider uppercase">{stat.label}</p>
                    <div className="h-px w-8 bg-blue-500 my-2" />
                  </div>
                  <span className="text-4xl font-mono font-black text-white">{stat.value}</span>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}