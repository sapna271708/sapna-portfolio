"use client";
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/constants/data';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = PORTFOLIO_DATA.profile.titles[titleIndex];
    
    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 1500);
        } else {
          timer = setTimeout(handleType, 80);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % PORTFOLIO_DATA.profile.titles.length);
        } else {
          timer = setTimeout(handleType, 40);
        }
      }
    };

    timer = setTimeout(handleType, 60);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number }> = [];
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    for (let i = 0; i < 65; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1,
      });
    }

    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(59, 130, 246, 0.25)';
      
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-4 pt-16">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="text-xs md:text-sm font-semibold tracking-[0.4em] bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent uppercase block mb-4">
            Available For Opportunities
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-6">
            {PORTFOLIO_DATA.profile.name}
          </h1>
        </motion.div>

        <div className="h-10 md:h-14 mb-6">
          <span className="text-xl md:text-3xl font-mono text-zinc-400 bg-zinc-900/60 px-4 py-2 rounded-lg border border-zinc-800 backdrop-blur-sm">
            {currentText}<span className="animate-ping text-blue-500">|</span>
          </span>
        </div>

        <p className="text-base md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          {PORTFOLIO_DATA.profile.headline}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a href="#projects" className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium transition-all duration-300 hover:bg-zinc-200">
            View Projects <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a href="#" className="flex items-center gap-2 bg-zinc-900 text-white border border-zinc-800 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:bg-zinc-800">
            <Download size={16} /> Download Resume
          </a>
          <a href="#contact" className="flex items-center gap-2 bg-blue-600/10 text-blue-400 border border-blue-500/20 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:bg-blue-600/20">
            <Mail size={16} /> Contact Me
          </a>
        </div>

        <div className="border-t border-zinc-900 pt-8 max-w-3xl mx-auto">
          <p className="text-xs tracking-widest text-zinc-600 uppercase mb-4">Core Technology Matrix</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-zinc-500 font-medium">
            {PORTFOLIO_DATA.techIcons.map((icon, idx) => (
              <span key={idx} className="hover:text-zinc-200 transition-colors duration-200 cursor-default">//{icon}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}