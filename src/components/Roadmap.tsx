import React from 'react';
import { CheckCircle2, Circle, ArrowUpRight, Award, Calendar } from 'lucide-react';
import { RoadmapItem } from '../types';

const timeline: RoadmapItem[] = [
  {
    year: '2026',
    phase: 'Phase I',
    title: 'Supply Chain & POS Integration',
    description: 'Establish the core structural marketplace and partner POS terminal connections across primary test sectors.',
    items: [
      'Fit10X Marketplace consumer launch',
      'Integration with local premium restaurants',
      'Unified molecular nutritional dataset v1',
      'Canada-wide delivery logistics sync'
    ],
    status: 'active'
  },
  {
    year: '2027',
    phase: 'Phase II',
    title: 'Enterprise Wellness & Clinical Care',
    description: 'Scale the platform out to corporate wellness schemes, insurance brokers, and regional clinical healthcare networks.',
    items: [
      'B2B Employer Wellness challenges dashboard',
      'Electronic Health Records (EHR) integrations',
      'Real-time continuous glucose monitor (CGM) sensor sync',
      'Therapeutic meal-prep plans (Diabetes & Heart health)'
    ],
    status: 'upcoming'
  },
  {
    year: '2028',
    phase: 'Phase III',
    title: 'Global Deployment & Insurance Prescription',
    description: 'Global expansion hubs deploying the Fit10X Nutrition APIs directly into governmental insurance networks.',
    items: [
      'Worldwide developer API rails launch',
      'Direct-to-insurance prescription coverage coding',
      'Wearable smart-ring native partnerships',
      'Enterprise global logistic hub expansions'
    ],
    status: 'upcoming'
  }
];

export default function Roadmap() {
  return (
    <div className="w-full">
      <div className="text-center mb-12">
        <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-wider">
          Logistical Milestones
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-100 mt-1">
          The Fit10X Roadmap
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto mt-2">
          Executing our vision in structured phases to optimize global metabolic wellness.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative max-w-4xl mx-auto">
        {/* Central connecting vertical line */}
        <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[1px] bg-neutral-200 dark:bg-neutral-800 z-0" />

        <div className="space-y-12">
          {timeline.map((t, idx) => {
            const isLeft = idx % 2 === 0;
            const isActive = t.status === 'active';
            
            return (
              <div 
                key={t.year}
                className={`relative flex flex-col md:flex-row items-stretch gap-8 z-10 ${
                  isLeft ? 'md:flex-row-reverse' : ''
                }`}
              >
                
                {/* Visual marker dot on central axis */}
                <div className="absolute left-4 md:left-1/2 -translate-x-[16.5px] top-6 z-20 flex items-center justify-center">
                  <div className={`h-8 w-8 rounded-full border bg-white dark:bg-neutral-950 flex items-center justify-center ${
                    isActive 
                      ? 'border-emerald-500 text-emerald-500 shadow-md shadow-emerald-500/15 ring-4 ring-emerald-500/10' 
                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-400'
                  }`}>
                    {isActive ? (
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                    ) : (
                      <Circle className="h-2.5 w-2.5 fill-current" />
                    )}
                  </div>
                </div>

                {/* Left/Right Card Spacer */}
                <div className="hidden md:block w-1/2" />

                {/* Main Content Card */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0">
                  <div className={`p-6 rounded-3xl bg-white dark:bg-neutral-900/35 border transition-all duration-300 hover:shadow-lg ${
                    isActive 
                      ? 'border-emerald-500/35 shadow-sm shadow-emerald-500/5' 
                      : 'border-neutral-200/50 dark:border-neutral-800/50 hover:border-neutral-300 dark:hover:border-neutral-800'
                  }`}>
                    {/* Year badge */}
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-2xl font-black text-neutral-900 dark:text-neutral-100">
                          {t.year}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase">
                          {t.phase}
                        </span>
                      </div>
                      
                      {isActive ? (
                        <span className="text-[9px] font-mono font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                          Active Phase
                        </span>
                      ) : (
                        <span className="text-[9px] font-mono font-bold text-neutral-400 bg-neutral-100 dark:bg-neutral-900/60 border border-black/5 dark:border-white/5 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Upcoming
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-base font-bold text-neutral-800 dark:text-neutral-200">
                      {t.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                      {t.description}
                    </p>

                    {/* Milestones checklist list */}
                    <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-900/60">
                      <ul className="space-y-2">
                        {t.items.map((milestone, mIdx) => (
                          <li key={mIdx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                            <span className="leading-tight font-medium">{milestone}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
