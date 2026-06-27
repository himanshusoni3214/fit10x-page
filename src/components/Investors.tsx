import React from 'react';
import { TrendingUp, Globe, Coins, ShieldAlert, Zap, Layers } from 'lucide-react';
import { InvestorCard } from '../types';

const investorCards: InvestorCard[] = [
  {
    id: 'market',
    title: 'Massive TAM',
    metric: '$11.4T',
    description: 'The global nutrition, grocery, healthcare, and food service markets are worth trillions and ripe for computational optimization.',
    subPoints: ['Metabolic clinical costs climbing', 'Corporate health insurance demands', 'Personalized nutrition mandates'],
    iconName: 'TrendingUp'
  },
  {
    id: 'network',
    title: 'Network Effects',
    metric: 'NxN Grid',
    description: 'Every local restaurant POS or patient intake file uploaded makes our core computer vision and predictive models stronger and more integrated.',
    subPoints: ['Lock-in for hospitals', 'Supplier wholesale volume discounts', 'Shared training model weights'],
    iconName: 'Zap'
  },
  {
    id: 'dataset',
    title: 'AI Data Advantage',
    metric: '12M+ Records',
    description: 'Fit10X holds the largest proprietary structured molecular food ingredient catalog in North America, acting as an unassailable defensive moat.',
    subPoints: ['HPLC food laboratory validation', 'Serrated ingredient indexes', 'Continuous model fine-tunes'],
    iconName: 'Layers'
  },
  {
    id: 'revenue',
    title: 'Recurring Revenue',
    metric: 'SaaS + Take',
    description: 'Extremely high-margin multi-tiered monetization structure spans consumer subs, B2B POS software, and transactional marketplace commissions.',
    subPoints: ['B2B restaurant platform fees', 'Enterprise corporate licenses', 'Marketplace delivery take-rate'],
    iconName: 'Coins'
  },
  {
    id: 'scale',
    title: 'Canada 1st to Global',
    metric: '10X Speed',
    description: 'Engineered for seamless cross-border regulatory compliance. Scaling quickly through initial regional tests to direct worldwide medical expansion.',
    subPoints: ['HIPAA / PHIPA compliant', 'Health Canada standard blueprints', 'Global API deployment hubs'],
    iconName: 'Globe'
  }
];

export default function Investors() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'TrendingUp': return <TrendingUp className="h-5 w-5 text-emerald-500" />;
      case 'Zap': return <Zap className="h-5 w-5 text-emerald-500" />;
      case 'Layers': return <Layers className="h-5 w-5 text-emerald-500" />;
      case 'Coins': return <Coins className="h-5 w-5 text-emerald-500" />;
      case 'Globe': return <Globe className="h-5 w-5 text-emerald-500" />;
      default: return <Layers className="h-5 w-5 text-emerald-500" />;
    }
  };

  return (
    <div className="w-full">
      <div className="text-center mb-12">
        <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-wider">
          Capital Allocators
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-100 mt-1">
          Why Fit10X Wins
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto mt-2">
          Building the foundational rails connecting bio-data with the physical food supply chain.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {investorCards.map((c) => (
          <div 
            key={c.id}
            className={`p-6 rounded-3xl bg-white dark:bg-neutral-900/35 border border-neutral-200/50 dark:border-neutral-800/50 flex flex-col justify-between hover:border-emerald-500/20 hover:shadow-lg transition-all duration-300 group ${
              c.id === 'revenue' || c.id === 'dataset' ? 'lg:col-span-1' : ''
            }`}
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b border-neutral-100 dark:border-neutral-900">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950/40 border border-black/5 dark:border-white/5">
                    {getIcon(c.iconName)}
                  </div>
                  <h3 className="font-display text-base font-bold text-neutral-900 dark:text-neutral-100">
                    {c.title}
                  </h3>
                </div>
                
                <span className="font-mono text-xs font-black text-emerald-500 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200/10">
                  {c.metric}
                </span>
              </div>

              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
                {c.description}
              </p>
            </div>

            {/* Checklist items */}
            <div className="mt-4 pt-4 border-t border-neutral-100/50 dark:border-neutral-900/30">
              <ul className="space-y-1.5">
                {c.subPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-[10px] text-neutral-500 dark:text-neutral-400 font-mono">
                    <span className="h-1 w-1 rounded-full bg-emerald-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
