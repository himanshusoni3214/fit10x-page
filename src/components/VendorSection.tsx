import React, { useState } from 'react';
import { 
  CheckCircle, Plus, Sparkles, Store, TrendingUp, 
  Layers, ChevronRight, BarChart3, Clock, AlertTriangle 
} from 'lucide-react';

export default function VendorSection() {
  const [activeTab, setActiveTab] = useState<'orders' | 'inventory'>('orders');

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Copy and benefits */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-wider">
              B2B Food Infrastructure
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-neutral-900 dark:text-neutral-100 mt-1">
              Grow Your Food Business With AI
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
              Plug your kitchen or wholesale supply line directly into our national personalized nutrition network. Receive orders mapped automatically to customer biometric requisites.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {[
              { title: 'More Customers', desc: 'Auto-routed directly via hospital and local health matches.' },
              { title: 'Smart Inventory', desc: 'AI forecast models predicting customer ingredient needs.' },
              { title: 'Higher Retention', desc: 'Weekly metabolic meal plans lock in long-term subscribers.' },
              { title: 'Better Margins', desc: 'Consolidated batch deliveries eradicate waste leakages.' },
            ].map((b, idx) => (
              <div key={idx} className="flex gap-2.5">
                <div className="h-5 w-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 flex items-center justify-center border border-emerald-200/20 shrink-0 mt-0.5">
                  <CheckCircle className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{b.title}</h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-tight">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button className="flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/10 transition-all">
              <Store className="h-4 w-4" />
              Become a Vendor Partner
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Interactive Merchant Dashboard mockup */}
        <div className="lg:col-span-7">
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900/35 border border-neutral-200/50 dark:border-neutral-800/50 relative overflow-hidden">
            {/* Ambient Background decoration */}
            <div className="absolute top-0 right-0 h-40 w-40 bg-emerald-500/5 rounded-full blur-3xl" />
            
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-900 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center border border-black/5 dark:border-white/5">
                  <BarChart3 className="h-4.5 w-4.5 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">Merchant POS Portal</h3>
                  <p className="text-[9px] text-neutral-400 font-mono">NODE_PARTNER_091 (Active)</p>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 bg-neutral-100 dark:bg-neutral-900 p-1 rounded-lg">
                <button 
                  onClick={() => setActiveTab('orders')}
                  className={`px-3 py-1 text-[9px] font-mono font-bold rounded ${
                    activeTab === 'orders' 
                      ? 'bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white shadow-sm' 
                      : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
                  }`}
                >
                  Live Orders
                </button>
                <button 
                  onClick={() => setActiveTab('inventory')}
                  className={`px-3 py-1 text-[9px] font-mono font-bold rounded ${
                    activeTab === 'inventory' 
                      ? 'bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white shadow-sm' 
                      : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
                  }`}
                >
                  AI Forecasts
                </button>
              </div>
            </div>

            {/* Tab content 1: Live orders synced to user profiles */}
            {activeTab === 'orders' ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-neutral-400 uppercase">Incoming Synced Demands</span>
                  <span className="text-[9px] font-mono text-emerald-500 flex items-center gap-1 animate-pulse">
                    ● 3 new matching orders
                  </span>
                </div>

                <div className="space-y-2">
                  {[
                    { id: '#8922', dish: 'Keto Salmon Plate', user: 'Patient #902 (Low Carb)', time: 'In 12 min', status: 'Approved' },
                    { id: '#8923', dish: 'Sourdough Avocado Egg', user: 'User #401 (High Protein)', time: 'In 24 min', status: 'Queued' },
                    { id: '#8924', dish: 'Anti-Inflammatory Broth', user: 'Patient #118 (Low Sodium)', time: 'In 35 min', status: 'Queued' },
                  ].map((ord) => (
                    <div key={ord.id} className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/40 border border-black/5 dark:border-white/5 flex items-center justify-between hover:border-emerald-500/20 transition-all">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-neutral-400">{ord.id}</span>
                        <div>
                          <div className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{ord.dish}</div>
                          <div className="text-[9px] text-neutral-400 font-mono">{ord.user}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1">
                          <Clock className="h-3 w-3 text-emerald-500" /> {ord.time}
                        </div>
                        <span className="text-[8px] font-mono text-emerald-500 font-bold uppercase">{ord.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              // Tab content 2: AI predictive stock inventory forecasting
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-neutral-400 uppercase">Ingredient Volume Predictor</span>
                  <span className="text-[9px] text-sky-500 flex items-center gap-1 font-mono">
                    Updated 2m ago
                  </span>
                </div>

                <div className="space-y-3 p-3 bg-neutral-50 dark:bg-neutral-900/40 rounded-xl border border-black/5 dark:border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Organic Wild Salmon</span>
                    <span className="text-[10px] font-mono text-emerald-500 font-bold">+12% expected demand</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '84%' }} />
                  </div>
                  <div className="flex justify-between text-[9px] text-neutral-400 font-mono">
                    <span>Forecast: 110 lbs</span>
                    <span>Safety Buffer: 20 lbs</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-yellow-500 shrink-0" />
                  <span className="text-[10px] font-medium text-yellow-600 dark:text-yellow-400 leading-tight">
                    Prediction warning: High avocado demand forecast for Sunday. Automatic wholesale ordering triggered to secure delivery.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
