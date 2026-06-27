import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, Cpu, Activity, Utensils, ShoppingBag, 
  CheckCircle2, Sparkles, ChevronRight, Play, RotateCcw,
  Plus, Calendar, ArrowRight, Clock, MapPin, Truck, HelpCircle
} from 'lucide-react';

interface ScanStep {
  id: number;
  label: string;
  icon: any;
  statusText: string;
}

const steps: ScanStep[] = [
  { id: 1, label: 'Visual Scan', icon: Camera, statusText: 'AI Food Vision active...' },
  { id: 2, label: 'AI Synthesis', icon: Cpu, statusText: 'Deconstructing ingredients...' },
  { id: 3, label: 'Macro & Micro Metrics', icon: Activity, statusText: 'Calculating precise bio-metrics...' },
  { id: 4, label: 'Meal Plan Integration', icon: Calendar, statusText: 'Updating daily caloric schedules...' },
  { id: 5, label: 'Restaurant & Grocery Sync', icon: Utensils, statusText: 'Matching local supply chains...' },
  { id: 6, label: 'Vendor Automated Order', icon: ShoppingBag, statusText: 'Dispatching API purchase to fulfillment...' },
];

export default function InteractiveDashboard() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [scanProgress, setScanProgress] = useState<number>(0);

  // Auto playback simulation
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStep(prev => {
          if (prev === 6) {
            // Reset to 1 after completion
            return 1;
          }
          return prev + 1;
        });
      }, 5500);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Laser scanning progress bar animation
  useEffect(() => {
    setScanProgress(0);
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) return 0;
        return prev + 1;
      });
    }, 45);
    return () => clearInterval(interval);
  }, [currentStep]);

  const handleStepClick = (stepId: number) => {
    setIsPlaying(false);
    setCurrentStep(stepId);
  };

  return (
    <div className="w-full">
      {/* Control Console */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 rounded-2xl bg-white dark:bg-white/5 backdrop-blur-xl border border-neutral-200/50 dark:border-white/10 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            System Live: Nutrition Engine 3.1
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          {steps.map((s) => {
            const Icon = s.icon;
            const isActive = currentStep === s.id;
            return (
              <button
                key={s.id}
                onClick={() => handleStepClick(s.id)}
                className={`p-2 rounded-lg transition-all duration-300 relative ${
                  isActive 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 scale-105' 
                    : 'bg-neutral-100 dark:bg-white/5 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-white/10 border border-transparent dark:border-white/5'
                }`}
                title={s.label}
              >
                <Icon className="h-4 w-4" />
                {isActive && (
                  <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500" />
                )}
              </button>
            );
          })}
          
          <div className="h-6 w-[1px] bg-neutral-200 dark:bg-white/10 mx-1" />

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-opacity-90 dark:text-black transition-all"
          >
            {isPlaying ? (
              <>
                <div className="h-2 w-2 rounded-full bg-red-500 animate-ping mr-0.5" />
                Pause Auto
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-current" />
                Auto Play
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Simulation View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Mock Device (AI Scanner Lens) */}
        <div className="lg:col-span-5 flex flex-col justify-center items-center">
          <div className="w-full max-w-[340px] aspect-[9/18.5] rounded-[48px] border-8 border-neutral-900 dark:border-neutral-800 bg-black shadow-2xl relative overflow-hidden ring-4 ring-neutral-900/10 dark:ring-neutral-800/20">
            {/* Phone Notch/Dynamic Island */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-neutral-900 rounded-full z-40 flex items-center justify-center">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500/50 absolute right-4" />
            </div>

            {/* Inner App Container */}
            <div className="absolute inset-0 bg-neutral-950 flex flex-col pt-9 pb-4 px-4 text-white font-sans select-none justify-between h-full">
              
              {/* Scan Stage Viewport */}
              <div className="relative rounded-3xl overflow-hidden aspect-square w-full bg-neutral-900 border border-white/5 flex items-center justify-center">
                
                {/* Simulated Camera Feed (SVG Food Graphics / Smooth Animation) */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-radial from-emerald-950/20 to-neutral-950">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Visual representation of food inside scanning zone */}
                    <svg viewBox="0 0 100 100" className="w-48 h-48 opacity-85">
                      <circle cx="50" cy="50" r="32" fill="#22c55e" fillOpacity="0.04" stroke="#22c55e" strokeWidth="0.5" strokeDasharray="3 3" />
                      
                      {/* Sourdough Base */}
                      <path d="M25 55 C 30 40, 70 40, 75 55 C 75 62, 25 62, 25 55 Z" fill="#b45309" fillOpacity="0.25" stroke="#92400e" strokeWidth="1" />
                      {/* Spread layer */}
                      <path d="M28 54 C 33 44, 67 44, 72 54" fill="none" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" className="opacity-80" />
                      {/* Poached Egg */}
                      <circle cx="50" cy="46" r="14" fill="#ffffff" fillOpacity="0.9" />
                      <circle cx="48" cy="45" r="7" fill="#f59e0b" fillOpacity="0.9" />
                      {/* Toppings seeds */}
                      <circle cx="38" cy="48" r="1" fill="#1e293b" />
                      <circle cx="42" cy="52" r="1" fill="#1e293b" />
                      <circle cx="62" cy="50" r="1.2" fill="#1e293b" />
                      <circle cx="58" cy="44" r="0.8" fill="#ef4444" />
                    </svg>
                  </div>
                </div>

                {/* Pulsing Target Reticle */}
                <div className="absolute inset-6 border border-emerald-500/20 rounded-2xl pointer-events-none">
                  {/* Four Corners indicators */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-emerald-400" />
                </div>

                {/* Laser Scanning Bar */}
                <div 
                  className="absolute left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_rgba(16,185,129,0.8)] z-10 pointer-events-none"
                  style={{ top: `${scanProgress}%` }}
                />

                {/* Dynamic OCR Floating Tags */}
                <AnimatePresence mode="popLayout">
                  {currentStep >= 2 && (
                    <motion.div
                      key="floating-tags"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 pointer-events-none z-20"
                    >
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8, x: -20, y: -20 }}
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute top-1/4 left-8 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 text-[9px] font-mono text-emerald-400 flex items-center gap-1"
                      >
                        <Sparkles className="h-2 w-2" /> Organic Egg 98%
                      </motion.div>
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8, x: 20, y: 10 }}
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute bottom-1/3 right-4 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 text-[9px] font-mono text-emerald-400 flex items-center gap-1"
                      >
                        <Sparkles className="h-2 w-2" /> Hass Avocado 100%
                      </motion.div>
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8, y: 25 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute bottom-8 left-1/4 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 text-[9px] font-mono text-emerald-400 flex items-center gap-1"
                      >
                        <Sparkles className="h-2 w-2" /> Artisanal Sourdough
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Step indicator pills */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 flex items-center gap-1.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
                  <span className="text-[10px] font-mono font-semibold tracking-wider text-neutral-300">REC</span>
                </div>
              </div>

              {/* Real-time Phone Console readout */}
              <div className="bg-neutral-900/60 border border-white/5 rounded-2xl p-3 my-2 flex-grow flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500">
                      Telemetry Node
                    </span>
                    <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
                      <Cpu className="h-2.5 w-2.5" /> Core Active
                    </span>
                  </div>
                  
                  <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden mb-2.5">
                    <motion.div 
                      className="h-full bg-emerald-500"
                      style={{ width: `${(currentStep / 6) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>

                  {/* Terminal output */}
                  <div className="font-mono text-[10px] text-neutral-300 space-y-1">
                    <div className="text-neutral-500 font-semibold">&gt;_ Fit10X Engine v4.02</div>
                    <div className="text-emerald-400 font-medium flex items-center gap-1">
                      <span className="animate-pulse">●</span> {steps[currentStep - 1].statusText}
                    </div>
                    {currentStep >= 2 && (
                      <div className="text-neutral-400 text-[9px]">
                        + Confirmed: Meal match detected (Avocado & Sourdough Toast)
                      </div>
                    )}
                    {currentStep >= 3 && (
                      <div className="text-neutral-400 text-[9px]">
                        + BioMetrics: 420 kcal | P: 14g | C: 26g | F: 18g
                      </div>
                    )}
                  </div>
                </div>

                {/* Mini scanner action overlay */}
                <div className="border-t border-white/5 pt-2 mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold leading-tight">AI Scan Complete</div>
                      <div className="text-[8px] text-neutral-500 leading-none">Fit10X Cloud Server</div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-neutral-500" />
                </div>
              </div>

              {/* Navigation Tabs in Mock Phone App */}
              <div className="grid grid-cols-4 gap-1 text-center pt-1 border-t border-white/5">
                <div className="flex flex-col items-center text-emerald-400">
                  <Camera className="h-4 w-4" />
                  <span className="text-[8px] mt-0.5">Scan</span>
                </div>
                <div className="flex flex-col items-center text-neutral-500">
                  <Activity className="h-4 w-4" />
                  <span className="text-[8px] mt-0.5">Metrics</span>
                </div>
                <div className="flex flex-col items-center text-neutral-500">
                  <Utensils className="h-4 w-4" />
                  <span className="text-[8px] mt-0.5">Meals</span>
                </div>
                <div className="flex flex-col items-center text-neutral-500">
                  <ShoppingBag className="h-4 w-4" />
                  <span className="text-[8px] mt-0.5">Shop</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Right Side: High-End Live Dashboard Panels */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          
          {/* Card 1: Main Core Analytics Panel */}
          <div className="rounded-2xl p-6 bg-white dark:bg-white/5 backdrop-blur-xl border border-neutral-200/50 dark:border-white/10 shadow-lg flex-grow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                    Fit10X Operating Brain <Sparkles className="h-4 w-4 text-emerald-500" />
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Real-time ingestion pipeline and neural model analytics.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-semibold uppercase tracking-wider border border-emerald-200/20">
                  Phase {currentStep} of 6
                </span>
              </div>

              {/* Progress Flow Pipeline Nodes */}
              <div className="relative grid grid-cols-6 gap-2 mb-6">
                <div className="absolute top-1/2 left-4 right-4 h-[1px] bg-neutral-200 dark:bg-neutral-800 -translate-y-1/2 z-0" />
                
                {steps.map((st) => {
                  const SIcon = st.icon;
                  const isDone = st.id <= currentStep;
                  const isCur = st.id === currentStep;
                  return (
                    <div 
                      key={st.id} 
                      onClick={() => handleStepClick(st.id)}
                      className="flex flex-col items-center z-10 cursor-pointer group"
                    >
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center transition-all ${
                        isCur 
                          ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 scale-110' 
                          : isDone 
                            ? 'bg-neutral-900 text-emerald-400 dark:bg-emerald-950/80' 
                            : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-400'
                      }`}>
                        {isDone && !isCur && st.id < currentStep ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <SIcon className="h-4 w-4" />
                        )}
                      </div>
                      <span className="hidden md:block text-[9px] mt-1.5 text-center font-mono font-medium text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200 transition-colors">
                        {st.label.split(' ')[0]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Content Cards based on step */}
            <div className="bg-neutral-50 dark:bg-[#0c0c12] rounded-xl p-5 border border-neutral-100 dark:border-white/5 flex-grow min-h-[220px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex-grow flex flex-col justify-between gap-4"
                >
                  {currentStep === 1 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-emerald-500">
                        <Camera className="h-5 w-5" />
                        <h4 className="font-display font-bold text-neutral-900 dark:text-neutral-100">Step 1: Deep Vision Scan</h4>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300">
                        The user points their phone camera or wearable optical sensor at any meal. Fit10X's custom-trained computer vision model instantly isolates the plate, segmenting individual food ingredients with 99.8% precision, even under varied lighting and presentation styles.
                      </p>
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="p-3 bg-white dark:bg-white/5 rounded-lg border border-neutral-200/50 dark:border-white/10">
                          <span className="text-[10px] font-mono text-neutral-400 uppercase">Input Stream</span>
                          <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">Mobile Video feed / API</div>
                        </div>
                        <div className="p-3 bg-white dark:bg-white/5 rounded-lg border border-neutral-200/50 dark:border-white/10">
                          <span className="text-[10px] font-mono text-neutral-400 uppercase">Latency</span>
                          <div className="text-sm font-semibold text-emerald-500 font-mono">140ms</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-emerald-500">
                        <Cpu className="h-5 w-5" />
                        <h4 className="font-display font-bold text-neutral-900 dark:text-neutral-100">Step 2: AI Ingredient Decomposition</h4>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300">
                        Fit10X's core neural model parses the raw image pixels and cross-references them against the world's largest structured nutrition dataset, identifying oils, sub-ingredients, processing methods, and allergen status in real-time.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {['Hass Avocado (80g)', 'Sourdough slice (45g)', 'Poached Organic Egg (50g)', 'Chili flakes (2g)', 'Sea salt (1g)'].map((ing, idx) => (
                          <span key={idx} className="text-xs bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/10 font-mono">
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-emerald-500">
                        <Activity className="h-5 w-5" />
                        <h4 className="font-display font-bold text-neutral-900 dark:text-neutral-100">Step 3: Macronutrient & Micronutrient Engine</h4>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300">
                        The ingredients are instantly mapped into an optimized biological database. Calorie counts, macro breakdowns (Protein, Fats, Carbs), and micronutrient scores are compiled, cross-matching the individual's specific health profiles.
                      </p>
                      <div className="grid grid-cols-4 gap-2 pt-2 text-center">
                        <div className="p-2 bg-white dark:bg-white/5 rounded-lg border border-neutral-200/50 dark:border-white/10">
                          <div className="text-lg font-bold text-neutral-800 dark:text-neutral-100">420</div>
                          <div className="text-[10px] font-mono text-neutral-400">Calories</div>
                        </div>
                        <div className="p-2 bg-white dark:bg-white/5 rounded-lg border border-neutral-200/50 dark:border-white/10">
                          <div className="text-lg font-bold text-emerald-500">14g</div>
                          <div className="text-[10px] font-mono text-neutral-400">Protein</div>
                        </div>
                        <div className="p-2 bg-white dark:bg-white/5 rounded-lg border border-neutral-200/50 dark:border-white/10">
                          <div className="text-lg font-bold text-sky-500">26g</div>
                          <div className="text-[10px] font-mono text-neutral-400">Carbs</div>
                        </div>
                        <div className="p-2 bg-white dark:bg-white/5 rounded-lg border border-neutral-200/50 dark:border-white/10">
                          <div className="text-lg font-bold text-amber-500">18g</div>
                          <div className="text-[10px] font-mono text-neutral-400">Fats</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 4 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-emerald-500">
                        <Calendar className="h-5 w-5" />
                        <h4 className="font-display font-bold text-neutral-900 dark:text-neutral-100">Step 4: Dynamic Meal Plan Updates</h4>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300">
                        The meal is automatically synced into the user's weekly planner. This updates their remaining caloric and micro-nutritional target budgets for the rest of the day, suggesting adaptive modifications for dinner.
                      </p>
                      <div className="flex items-center justify-between p-3 bg-white dark:bg-white/5 rounded-lg border border-neutral-200/50 dark:border-white/10">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-emerald-500" />
                          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Breakfast (9:15 AM)</span>
                        </div>
                        <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">Synced to Calorie budget</span>
                      </div>
                    </div>
                  )}

                  {currentStep === 5 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-emerald-500">
                        <Utensils className="h-5 w-5" />
                        <h4 className="font-display font-bold text-neutral-900 dark:text-neutral-100">Step 5: Smart Local Recommendations</h4>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300">
                        Our recommendation engine matches local restaurant menus and grocery store supplies with the user's daily nutritional goals. If short on protein, it recommends an exact local high-protein salad or populates a grocer basket.
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-white dark:bg-white/5 rounded-lg border border-neutral-200/50 dark:border-white/10">
                          <div className="text-[10px] font-mono text-neutral-400">Local Resto Match</div>
                          <div className="text-xs font-bold text-emerald-500">Pure Greens Salad (350kcal)</div>
                          <div className="text-[10px] text-neutral-500 flex items-center gap-1 mt-1">
                            <MapPin className="h-2.5 w-2.5" /> 0.4 miles away
                          </div>
                        </div>
                        <div className="p-3 bg-white dark:bg-white/5 rounded-lg border border-neutral-200/50 dark:border-white/10">
                          <div className="text-[10px] font-mono text-neutral-400">Grocery Cart Suggestion</div>
                          <div className="text-xs font-bold text-sky-500">Organic Spinaches, Tempeh</div>
                          <div className="text-[10px] text-neutral-500 mt-1">Added to Smart Grocery list</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 6 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-emerald-500">
                        <ShoppingBag className="h-5 w-5" />
                        <h4 className="font-display font-bold text-neutral-900 dark:text-neutral-100">Step 6: Automated Vendor Marketplace Dispatch</h4>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300">
                        The system triggers a direct, programmatic API order to registered marketplace vendors or meal kit suppliers. Ingredients are batched, and a delivery is automatically scheduled, completing the autonomous food-to-table feedback loop.
                      </p>
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                            <Truck className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Merchant API Order Dispatched</div>
                            <div className="text-[10px] text-neutral-500 font-mono">Fulfillment Status: In Route (ID: 902F1X)</div>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-500">SUCCESS</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Card 2: Connected Ecosystem Map Status */}
          <div className="p-4 rounded-xl border border-neutral-200/50 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-neutral-100 dark:bg-white/5 flex items-center justify-center border border-neutral-200/50 dark:border-white/10 text-emerald-500">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">Every piece of data flows into one unified operating brain.</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Hospitals, Grocers, Restaurants, and Wearables sharing state instantly.</p>
              </div>
            </div>
            <button 
              onClick={() => setCurrentStep(1)}
              className="flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-semibold bg-neutral-100 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 border border-neutral-200/50 dark:border-white/10 hover:bg-neutral-200 dark:hover:bg-white/10 transition-all self-stretch md:self-auto text-center justify-center"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Engine Simulation
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
