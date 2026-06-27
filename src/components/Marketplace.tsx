import React, { useState, useMemo } from 'react';
import { Search, Star, Sparkles, Filter, ShieldCheck, ChevronRight, ShoppingCart } from 'lucide-react';
import { MarketplaceItem } from '../types';

const items: MarketplaceItem[] = [
  {
    id: 'm1',
    name: 'Metabolic Salmon & Broccoli',
    category: 'Meal Prep',
    rating: 4.9,
    tags: ['Keto', 'Diabetes Approved', 'High Protein'],
    description: 'Wild-caught Pacific salmon on steamed organic florets dressed with cold-pressed extra virgin olive oil.',
    image: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    logoText: 'KETO CLINICAL KITCHENS',
    calories: '420 kcal',
    protein: '38g'
  },
  {
    id: 'm2',
    name: 'Precision Macro Greens Bowl',
    category: 'Restaurants',
    rating: 4.8,
    tags: ['Vegan', 'Low Sodium', 'Gluten Free'],
    description: 'Shaved Tuscan kale, organic quinoa, roasted sweet potatoes, heirloom tomatoes, and pumpkin seeds.',
    image: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
    logoText: 'GREEN ROOT BISTRO',
    calories: '310 kcal',
    protein: '11g'
  },
  {
    id: 'm3',
    name: 'Grass-Fed Sirloin & Yam',
    category: 'Meal Prep',
    rating: 4.9,
    tags: ['Active Protein', 'Clean Carbs'],
    description: 'Aged grass-fed beef slices with baked sweet potato rounds and charred garlic asparagus spears.',
    image: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
    logoText: 'APEX ATHLETE PREP',
    calories: '540 kcal',
    protein: '45g'
  },
  {
    id: 'm4',
    name: 'Native Organic Whey Isolate',
    category: 'Protein',
    rating: 5.0,
    tags: ['Bio-Available', 'Grass-Fed'],
    description: 'Ultra-filtered cold-pressed isolate protein powder. Third-party tested, zero sweeteners or fillers.',
    image: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
    logoText: 'ELEMENTAL NUTRITION',
    calories: '110 kcal',
    protein: '26g'
  },
  {
    id: 'm5',
    name: 'Activated Charcoal Seed Crackers',
    category: 'Healthy Snacks',
    rating: 4.7,
    tags: ['Low Glycemic', 'Keto Approved'],
    description: 'Gently dehydrated pumpkin, flax, sunflower, and sesame seeds mixed with raw activated coconut charcoal.',
    image: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    logoText: 'O2 FOOD LABS',
    calories: '90 kcal',
    protein: '4g'
  },
  {
    id: 'm6',
    name: 'Cognitive Magnesium L-Threonate',
    category: 'Supplements',
    rating: 4.95,
    tags: ['Brain Support', 'Deep Sleep'],
    description: 'Highly bio-absorbable magnesium optimized to cross the blood-brain barrier, boosting focus and deep delta sleep.',
    image: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
    logoText: 'MED-CORE LABORATORY',
    calories: '0 kcal',
    protein: '0g'
  },
  {
    id: 'm7',
    name: 'Micro-Nutrient Berry Basket',
    category: 'Fresh Produce',
    rating: 4.9,
    tags: ['Organic', 'Antioxidant Rich'],
    description: 'Fresh-picked wild mountain blueberries, blackberries, and strawberries. Supercooled immediately at source.',
    image: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
    logoText: 'PACIFIC HARVESTS',
    calories: '65 kcal',
    protein: '1.2g'
  },
  {
    id: 'm8',
    name: 'Heirloom Organic Spinach Box',
    category: 'Groceries',
    rating: 4.8,
    tags: ['Soil-Grown', 'Iron Rich'],
    description: 'Earthy heirloom broadleaf spinaches cultivated in nutrient-dense mineralized soil, rich in natural folate.',
    image: 'linear-gradient(135deg, #84cc16 0%, #65a30d 100%)',
    logoText: 'WHOLE EARTH SUPPLY',
    calories: '20 kcal',
    protein: '2g'
  }
];

export default function Marketplace() {
  const [search, setSearch] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Restaurants', 'Meal Prep', 'Groceries', 'Protein', 'Healthy Snacks', 'Supplements', 'Fresh Produce'];

  // Search and filter logic
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.description.toLowerCase().includes(search.toLowerCase()) ||
                          item.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-wider">
            Connected Supply Chains
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-100 mt-1">
            Fit10X Marketplace
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1.5">
            Instantly browse, filter, and dispatch real nutritional products to your table.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search macro, tags, or brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2.5 pl-10 rounded-xl font-sans text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500/50 glass-input text-neutral-800 dark:text-white"
          />
          <Search className="h-4 w-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Category Tabs Scroll bar */}
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
              activeCategory === cat
                ? 'bg-neutral-900 text-white border-neutral-900 dark:bg-neutral-100 dark:text-neutral-950 dark:border-neutral-100'
                : 'bg-white dark:bg-neutral-900/35 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 border-neutral-200/50 dark:border-neutral-800/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div 
            key={item.id}
            className="rounded-3xl bg-white dark:bg-neutral-900/35 border border-neutral-200/50 dark:border-neutral-800/50 overflow-hidden flex flex-col justify-between hover:border-emerald-500/20 hover:shadow-lg transition-all duration-300 group hover:translate-y-[-2px]"
          >
            <div>
              {/* Packaging Header (Geometric Abstract Cover) */}
              <div 
                className="h-32 relative flex flex-col justify-between p-4 text-white"
                style={{ background: item.image }}
              >
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
                <span className="font-mono text-[9px] font-black uppercase tracking-widest bg-black/35 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 self-start">
                  {item.logoText}
                </span>

                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-mono font-bold bg-white/15 backdrop-blur-sm px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                  
                  <div className="flex items-center gap-1 font-semibold text-xs bg-black/40 px-1.5 py-0.5 rounded">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> {item.rating}
                  </div>
                </div>
              </div>

              {/* Card details */}
              <div className="p-5">
                <h3 className="font-display text-sm font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-500 transition-colors">
                  {item.name}
                </h3>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {item.tags.map((tag, idx) => (
                    <span key={idx} className="text-[8px] font-mono font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/40 border border-black/5 dark:border-white/5 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Macro specs and CTA */}
            <div className="p-5 border-t border-neutral-100 dark:border-neutral-900/60 flex items-center justify-between">
              {item.calories && item.calories !== '0 kcal' ? (
                <div>
                  <span className="text-[8px] font-mono text-neutral-400 uppercase leading-none">Macro Profile</span>
                  <div className="text-[11px] font-mono font-bold text-neutral-700 dark:text-neutral-300">
                    {item.calories} | <span className="text-emerald-500">{item.protein} P</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-500">
                  <ShieldCheck className="h-3.5 w-3.5" /> LAB TESTED
                </div>
              )}

              <button className="h-8 w-8 rounded-full bg-neutral-900 hover:bg-emerald-500 text-white dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-emerald-500 dark:hover:text-white flex items-center justify-center transition-all shadow-md">
                <ShoppingCart className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="col-span-full py-12 text-center">
            <p className="text-sm text-neutral-400 font-mono">No matching macro products found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
