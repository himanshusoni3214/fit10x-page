import React from 'react';
import { ShieldCheck, Zap, Cpu, Server, CheckCircle } from 'lucide-react';

interface Stat {
  value: string;
  label: string;
  description: string;
  icon: any;
}

const stats: Stat[] = [
  {
    value: '50,000+',
    label: 'Meals Analyzed',
    description: 'Instant structural scans matching real-time patient metadata.',
    icon: Cpu
  },
  {
    value: '100+',
    label: 'Restaurant Partners',
    description: 'Wholesale POS integrations cooking on adaptive bio-demand.',
    icon: Zap
  },
  {
    value: '99.8%',
    label: 'AI Model Precision',
    description: 'Computer vision deconstructing chemical ingredients instantly.',
    icon: ShieldCheck
  },
  {
    value: 'Enterprise-API',
    label: 'Architecture Ready',
    description: 'Direct ingestion hooks built for major hospitals and insurance.',
    icon: Server
  }
];

export default function TrustNumbers() {
  return (
    <div className="w-full">
      {/* Upper Logo / Security Strip */}
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-12 py-6 border-y border-neutral-100 dark:border-white/5">
        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
          Trusted by Industry Leaders:
        </span>
        <div className="flex flex-wrap items-center justify-center gap-6 opacity-60 dark:opacity-40">
          <div className="flex items-center gap-1.5 font-display font-black text-sm tracking-tight text-neutral-800 dark:text-neutral-200">
            <div className="h-4 w-4 bg-emerald-500 rounded-sm" /> BIO-LOGIC
          </div>
          <div className="flex items-center gap-1.5 font-display font-semibold text-sm tracking-wide text-neutral-800 dark:text-neutral-200">
            MED-CORE CLINICS
          </div>
          <div className="flex items-center gap-1.5 font-display font-bold text-sm text-neutral-800 dark:text-neutral-200">
            APEX DISPATCH
          </div>
          <div className="flex items-center gap-1.5 font-display font-light text-sm tracking-widest text-neutral-800 dark:text-neutral-200">
            O2 FOOD LABS
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur-md border border-neutral-200/50 dark:border-white/10 hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between hover:translate-y-[-2px] group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-neutral-50 dark:bg-white/5 text-neutral-500 dark:text-neutral-400 border border-black/5 dark:border-white/10 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-500 font-bold">
                  <CheckCircle className="h-3 w-3" /> VERIFIED
                </div>
              </div>

              <div>
                <div className="font-display text-3xl font-black tracking-tight text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {s.value}
                </div>
                <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 mt-1">
                  {s.label}
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
