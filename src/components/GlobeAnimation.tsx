import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, Zap } from 'lucide-react';

interface GlobeNode {
  id: string;
  label: string;
  x: number; // percentage offset in SVG
  y: number;
  description: string;
  color: string;
}

const globeNodes: GlobeNode[] = [
  { id: 'customer', label: 'Customer Intake', x: 28, y: 35, description: 'User consumes bio-personalized food', color: '#10b981' },
  { id: 'restaurant', label: 'Local Restaurant POS', x: 72, y: 25, description: 'Kitchen cooks custom macro meal', color: '#0ea5e9' },
  { id: 'ai_brain', label: 'Fit10X Core Engine', x: 50, y: 50, description: 'SaaS brain recalculating medical data', color: '#f59e0b' },
  { id: 'tracker', label: 'Fitness Sensors', x: 22, y: 65, description: 'Wearables monitoring blood sugar & glucose', color: '#ec4899' },
  { id: 'doctor', label: 'Physician / Hospital API', x: 80, y: 60, description: 'Doctor monitoring metabolic health profile', color: '#8b5cf6' },
  { id: 'coach', label: 'Nutritionist Coach', x: 68, y: 75, description: 'Dietitian adjusting weekly menu logs', color: '#14b8a6' },
  { id: 'marketplace', label: 'Fit10X Marketplace', x: 34, y: 80, description: 'Dynamic cart grouping organic wholesale suppliers', color: '#f43f5e' },
  { id: 'supplier', label: 'Supplier / Logistics', x: 50, y: 18, description: 'Food delivery dispatched to kitchen', color: '#84cc16' }
];

export default function GlobeAnimation() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [rotationAngle, setRotationAngle] = useState<number>(0);

  // Auto-cycle through the dots
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % globeNodes.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Soft rotation of background lines
  useEffect(() => {
    const frame = requestAnimationFrame(function rotate() {
      setRotationAngle(angle => (angle + 0.1) % 360);
      requestAnimationFrame(rotate);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const currentNode = globeNodes[activeStep];

  return (
    <div className="w-full flex flex-col md:flex-row items-center gap-8 p-6 rounded-3xl glass-panel border border-neutral-200/40 dark:border-white/5 relative overflow-hidden">
      
      {/* Decorative Glow Elements */}
      <div className="absolute -top-12 -left-12 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

      {/* Left side: Rotating high-tech vector sphere/network */}
      <div className="w-full md:w-1/2 flex items-center justify-center aspect-square relative max-w-[340px] mx-auto">
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full text-neutral-300 dark:text-neutral-800 transition-colors duration-500"
        >
          {/* External Halo Ring */}
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="2 4" />
          
          {/* Rotating Globe Lat/Long grid */}
          <g transform={`rotate(${rotationAngle}, 50, 50)`} className="opacity-40">
            {/* Outline circle */}
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            {/* Longitude Ellipses */}
            <ellipse cx="50" cy="50" rx="40" ry="20" fill="none" stroke="currentColor" strokeWidth="0.4" />
            <ellipse cx="50" cy="50" rx="40" ry="10" fill="none" stroke="currentColor" strokeWidth="0.4" />
            <ellipse cx="50" cy="50" rx="20" ry="40" fill="none" stroke="currentColor" strokeWidth="0.4" />
            <ellipse cx="50" cy="50" rx="10" ry="40" fill="none" stroke="currentColor" strokeWidth="0.4" />
            
            {/* Latitude horizontal lines */}
            <line x1="15" y1="30" x2="85" y2="30" stroke="currentColor" strokeWidth="0.3" />
            <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.3" />
            <line x1="15" y1="70" x2="85" y2="70" stroke="currentColor" strokeWidth="0.3" />
          </g>

          {/* Glowing laser lines connecting active node to AI Brain (centered at 50,50) */}
          <g>
            {globeNodes.map((node, index) => {
              const isActive = index === activeStep;
              const isBrain = node.id === 'ai_brain';
              if (isBrain) return null;

              return (
                <line
                  key={node.id}
                  x1={node.x}
                  y1={node.y}
                  x2="50"
                  y2="50"
                  stroke={isActive ? 'url(#activeGlow)' : 'currentColor'}
                  strokeWidth={isActive ? '1.5' : '0.15'}
                  className="transition-all duration-500 text-neutral-200 dark:text-neutral-800"
                />
              );
            })}
          </g>

          {/* Gradients */}
          <defs>
            <linearGradient id="activeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.8" />
            </linearGradient>
            <radialGradient id="brainGlow">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Core AI Brain Glow behind center */}
          <circle cx="50" cy="50" r="16" fill="url(#brainGlow)" className="animate-pulse-slow" />

          {/* Plotting Nodes on Globe */}
          {globeNodes.map((node, index) => {
            const isActive = index === activeStep;
            return (
              <g key={node.id} className="cursor-pointer" onClick={() => setActiveStep(index)}>
                {/* Active node glow halo */}
                {isActive && (
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r="4.5" 
                    fill="none" 
                    stroke={node.color} 
                    strokeWidth="1.5" 
                    className="animate-ping"
                  />
                )}
                
                {/* Real node marker */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? '3' : '1.8'}
                  fill={isActive ? node.color : '#6b7280'}
                  className="transition-all duration-500 shadow-md"
                />
              </g>
            );
          })}
        </svg>

        {/* Floating icon representing high speed transmission */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 shadow-lg text-emerald-500">
          <Zap className="h-5 w-5 animate-pulse" />
        </div>
      </div>

      {/* Right side: Real-time telemetry cards */}
      <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-bold">
            Real-Time Sync Engine
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          The Solution: Fit10X Synaptic Grid
        </h3>
        
        <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
          Fit10X eliminates standard dietary guesswork. We unify grocery networks, POS APIs, wearable diagnostic trackers, healthcare providers, and individual kitchen counters into a frictionless feed.
        </p>

        {/* Stepper Card */}
        <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900/60 transition-all duration-300">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-neutral-400 uppercase">Active Synaptic Signal</span>
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentNode.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="text-sm font-bold text-neutral-800 dark:text-neutral-200 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: currentNode.color }} />
                {currentNode.label}
              </h4>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                {currentNode.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Grid status counters */}
        <div className="grid grid-cols-2 gap-2 pt-2 text-center font-mono">
          <div className="p-2.5 rounded-xl border border-black/5 dark:border-white/5 bg-white dark:bg-neutral-900/20">
            <div className="text-sm font-bold text-neutral-900 dark:text-neutral-100">8 Connected</div>
            <div className="text-[9px] text-neutral-400 uppercase mt-0.5">Core Sectors</div>
          </div>
          <div className="p-2.5 rounded-xl border border-black/5 dark:border-white/5 bg-white dark:bg-neutral-900/20">
            <div className="text-sm font-bold text-emerald-500">Live Syncing</div>
            <div className="text-[9px] text-neutral-400 uppercase mt-0.5">System State</div>
          </div>
        </div>

      </div>

    </div>
  );
}
