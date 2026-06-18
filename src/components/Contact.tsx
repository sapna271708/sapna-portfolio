"use client";
import React, { useState, FormEvent } from 'react';
import { PORTFOLIO_DATA } from '../constants/data';
import { Send } from 'lucide-react';

export default function Contact() {
  // 1. यहाँ हमने 'error' स्टेटस को भी जोड़ दिया है
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');

   
    const accessKey = "d365553b-bc7b-4968-860f-12dacb464728"; 

    const formData = new FormData();
    formData.append("access_key", accessKey);
    formData.append("name", formState.name);
    formData.append("email", formState.email);
    formData.append("message", formState.message);
    formData.append("subject", `New Portfolio Message from ${formState.name}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        setFormState({ name: '', email: '', message: '' }); 
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-black px-4 relative border-t border-zinc-900/50">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-widest text-blue-500 font-mono font-bold">05 // Inquiries</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">Let's Connect.</h2>
            <p className="text-zinc-400 text-sm">{PORTFOLIO_DATA.profile.email}</p>
            <div className="flex gap-4 font-mono text-xs text-zinc-400">
              <a href={PORTFOLIO_DATA.profile.linkedin} target="_blank" rel="noreferrer" className="px-4 py-2 bg-zinc-900 rounded-lg hover:text-white border border-zinc-800 transition-colors">
                [ LinkedIn ]
              </a>
              <a href={PORTFOLIO_DATA.profile.github} target="_blank" rel="noreferrer" className="px-4 py-2 bg-zinc-900 rounded-lg hover:text-white border border-zinc-800 transition-colors">
                [ GitHub ]
              </a>
            </div>
          </div>
          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4 bg-zinc-950/40 p-6 rounded-xl border border-white/[0.04]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Name" required className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" value={formState.name} onChange={e => setFormState({...formState, name: e.target.value})} />
                <input type="email" placeholder="Email" required className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" value={formState.email} onChange={e => setFormState({...formState, email: e.target.value})} />
              </div>
              <textarea placeholder="Message" rows={4} required className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 resize-none" value={formState.message} onChange={e => setFormState({...formState, message: e.target.value})} />
              
              {status === 'success' && <p className="text-green-500 text-sm">Message sent successfully!</p>}
              <button type="submit" disabled={status === 'sending'} className="w-full bg-blue-600 hover:bg-blue-500 text-white text-sm py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors">
                {status === 'idle' && <><p>Transmit Message</p> <Send size={14} /></>}
                {status === 'sending' && "Processing..."}
                {status === 'success' && "Message Sent ✓"}
                {status === 'error' && "Something went wrong. Try again!"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}