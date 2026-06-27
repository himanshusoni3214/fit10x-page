import React from 'react';
import { Sparkles, ArrowUpRight, Github, Twitter, Linkedin, Server } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full relative overflow-hidden bg-[#050505] text-neutral-400 pt-20 pb-12 border-t border-white/5">
      
      {/* Decorative vector background lines / gradient halos */}
      <div className="absolute top-0 left-1/4 h-72 w-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-72 w-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Large Bold Final CTA Block */}
        <section id="invest" className="relative p-8 md:p-12 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl mb-16 overflow-hidden text-center max-w-5xl mx-auto shadow-2xl">
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />

          <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
            <div className="flex justify-center">
              <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-400/10 px-3.5 py-1 rounded-full uppercase tracking-widest border border-emerald-400/10 flex items-center gap-1.5 animate-pulse">
                <Sparkles className="h-3.5 w-3.5" /> SECURE ALLOCATION OPEN
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
              Join the Future of Nutrition.
            </h2>
            
            <p className="text-sm md:text-base text-neutral-300 leading-relaxed font-sans max-w-2xl mx-auto">
              Whether you're an investor, restaurant, healthcare provider, or food business, Fit10X is building the infrastructure that powers personalized nutrition worldwide. Secure your node on the network.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-4">
              <a 
                href="#demo"
                className="w-full sm:w-auto text-xs font-semibold px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/10 transition-all text-center"
              >
                Become a Partner
              </a>
              <a 
                href="mailto:drsoni.muskan@gmail.com"
                className="w-full sm:w-auto text-xs font-semibold px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-100 text-black transition-all text-center flex items-center justify-center gap-1"
              >
                Book Investor Meeting <ArrowUpRight className="h-4 w-4" />
              </a>
              <a 
                href="#demo"
                className="w-full sm:w-auto text-xs font-semibold px-6 py-3.5 rounded-xl bg-transparent hover:bg-white/10 text-neutral-300 border border-white/10 transition-all text-center"
              >
                Request Developer Demo
              </a>
            </div>
          </div>
        </section>

        {/* Unified corporate metadata link grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-t border-white/5 pt-12">
          
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-display font-black tracking-tighter text-xs">
                F10X
              </div>
              <span className="font-display text-sm font-black text-white tracking-tight">
                Fit10X
              </span>
            </a>
            <p className="text-xs text-neutral-500 leading-relaxed">
              The AI Operating System for Personalized Nutrition. Powering clinical, restaurant, and enterprise supply networks worldwide.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs text-white uppercase tracking-wider font-bold mb-4">PLATFORM SERVICES</h4>
            <ul className="space-y-2 text-xs text-neutral-500">
              <li><a href="#demo" className="hover:text-emerald-400">Deep Vision OCR API</a></li>
              <li><a href="#features" className="hover:text-emerald-400">B2B POS Gateway</a></li>
              <li><a href="#marketplace" className="hover:text-emerald-400">Metabolic Nutrition AI</a></li>
              <li><a href="#architecture" className="hover:text-emerald-400">Clinical Prescriptions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-white uppercase tracking-wider font-bold mb-4">RESOURCES</h4>
            <ul className="space-y-2 text-xs text-neutral-500">
              <li><a href="#" className="hover:text-emerald-400">HIPAA Compliance Registry</a></li>
              <li><a href="#" className="hover:text-emerald-400">API Documentation</a></li>
              <li><a href="#" className="hover:text-emerald-400">HL7 / FHIR Integration Map</a></li>
              <li><a href="#" className="hover:text-emerald-400">White Paper v2.0</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-white uppercase tracking-wider font-bold mb-4">CORPORATE</h4>
            <ul className="space-y-2 text-xs text-neutral-500">
              <li><a href="#" className="hover:text-emerald-400">Press Kit</a></li>
              <li><a href="#" className="hover:text-emerald-400">Careers (Saskatchewan / Canada)</a></li>
              <li><a href="mailto:drsoni.muskan@gmail.com" className="hover:text-emerald-400">Contact Developer Support</a></li>
              <li><a href="#" className="hover:text-emerald-400">Legal Terms & Privacy Vault</a></li>
            </ul>
          </div>

        </div>

        {/* Global Footer baseline strip */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-[10px] text-neutral-500">
            <Server className="h-4 w-4 text-emerald-500" />
            <span>© 2026 Fit10X Technologies, Inc. All rights reserved. Made in Canada.</span>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4 text-neutral-500 hover:text-neutral-400">
            <a href="#" aria-label="Twitter link" className="hover:text-emerald-400 transition-colors"><Twitter className="h-4 w-4" /></a>
            <a href="#" aria-label="LinkedIn link" className="hover:text-emerald-400 transition-colors"><Linkedin className="h-4 w-4" /></a>
            <a href="#" aria-label="GitHub link" className="hover:text-emerald-400 transition-colors"><Github className="h-4 w-4" /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
