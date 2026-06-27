import React, { useState, useMemo } from 'react';
import { Star, Sparkles, Quote, CheckCircle, ChevronRight } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 't1',
    category: 'Investor',
    quote: "Fit10X represents the most exciting B2B software infrastructure play I have seen in a decade. They aren't cooking food; they are writing the foundational software standards that connect molecular biology with global restaurant chains.",
    author: "Elena Rostova",
    role: "General Partner",
    company: "Sovereign Health Ventures",
    avatarColor: 'bg-emerald-500'
  },
  {
    id: 't2',
    category: 'Restaurant',
    quote: "Integrating our POS with the Fit10X API immediately unlocked a flood of repeat orders from regional clinical databases. Cooking custom macros became as frictionless as shipping regular dishes.",
    author: "Marcus Vance",
    role: "Culinary Director",
    company: "GreenRoot Kitchens Group",
    avatarColor: 'bg-sky-500'
  },
  {
    id: 't3',
    category: 'Dietitian',
    quote: "Before Fit10X, helping diabetic patients with nutritional compliance was a manual nightmare. Now, I write a clinical recipe in their portal, and the exact ingredients arrive on their porch from local vendors.",
    author: "Dr. Sarah Lin, RD",
    role: "Chief of Endocrinology Nutrition",
    company: "Metabolic Health Alliance",
    avatarColor: 'bg-purple-500'
  },
  {
    id: 't4',
    category: 'Corporate HR',
    quote: "Negotiating employee healthcare insurance premiums was incredibly simple this year. We demonstrated a verified 42% drop in high-risk employee metabolic spike indicators through the Fit10X cafeterias program.",
    author: "David Vance",
    role: "VP of Employee Success",
    company: "Apex Tech Canada",
    avatarColor: 'bg-amber-500'
  }
];

export default function Testimonials() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  const categories = ['All', 'Investor', 'Restaurant', 'Dietitian', 'Corporate HR'];

  const filteredTestimonials = useMemo(() => {
    if (activeCategory === 'All') return testimonials;
    return testimonials.filter(t => t.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="w-full">
      <div className="text-center mb-12">
        <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-wider">
          Ecosystem Testimonials
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-100 mt-1">
          Endorsed by Industry Leaders
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto mt-2">
          Read how investors, clinicians, chefs, and HR departments are scaling personalized nutrition with Fit10X.
        </p>
      </div>

      {/* Categories */}
      <div className="flex gap-2 justify-center overflow-x-auto pb-6 scrollbar-none mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
              activeCategory === cat
                ? 'bg-neutral-900 text-white border-neutral-900 dark:bg-neutral-100 dark:text-neutral-950 dark:border-neutral-100'
                : 'bg-white dark:bg-neutral-900/35 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 border-neutral-200/50 dark:border-neutral-800/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of quote cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {filteredTestimonials.map((t) => (
          <div 
            key={t.id}
            className="p-6 rounded-3xl bg-white dark:bg-neutral-900/35 border border-neutral-200/50 dark:border-neutral-800/50 flex flex-col justify-between hover:border-emerald-500/20 hover:shadow-lg transition-all duration-300 relative group"
          >
            <div>
              {/* Card Quote icon Header */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-neutral-100 dark:border-neutral-900/60">
                <div className="flex items-center gap-2">
                  <div className={`h-8 w-8 rounded-full ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold font-mono`}>
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{t.author}</h4>
                    <span className="text-[9px] font-mono text-neutral-400 font-semibold uppercase">{t.company}</span>
                  </div>
                </div>
                <Quote className="h-5 w-5 text-emerald-500/30 dark:text-emerald-500/20 group-hover:text-emerald-500/40 transition-colors" />
              </div>

              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed italic">
                "{t.quote}"
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-neutral-100/50 dark:border-neutral-900/30 flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-neutral-400 bg-neutral-100 dark:bg-neutral-900/60 px-2.5 py-0.5 rounded border border-black/5 dark:border-white/5">
                ROLE: {t.role}
              </span>
              <div className="flex items-center gap-1 text-[9px] font-mono text-emerald-500 font-bold">
                <CheckCircle className="h-3 w-3" /> VERIFIED MATCH
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
