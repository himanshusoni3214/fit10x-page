import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, Brain, MessageSquare, ShieldCheck, 
  Database, LineChart, Cpu, BarChart3, Terminal, Check
} from 'lucide-react';

interface FeatureCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  metric: string;
  metricLabel: string;
  highlights: string[];
}

const features: FeatureCard[] = [
  {
    id: 'vision',
    title: 'Precision Food Vision',
    subtitle: 'Advanced Computer Vision',
    description: 'Deconstruct raw food pixels into full chemical compound lists under 150 milliseconds. Recognizes hidden cooking oils, seed grades, and micro-nutrients.',
    icon: Camera,
    metric: '140ms',
    metricLabel: 'Processing Latency',
    highlights: ['Multi-object dish segmentation', 'Hidden oil detection modeling', '99.8% pixel-to-gram accuracy']
  },
  {
    id: 'coach',
    title: 'AI Chat Nutritionist',
    subtitle: 'Generative Conversational Health',
    description: 'A 24/7 hyper-personalized medical dietary agent syncing with your wearable blood glucose telemetry to offer proactive coaching and meal overrides.',
    icon: MessageSquare,
    metric: 'LLM-v4',
    metricLabel: 'Underlying Fine-Tune',
    highlights: ['Synchronized glucose feedback', 'Adaptive menu override chat', 'Hospital-grade privacy compliance']
  },
  {
    id: 'vendor',
    title: 'Merchant Analytics Hub',
    subtitle: 'POS & Inventory SaaS',
    description: 'Enable kitchens to receive predictive client meal requests days before cooking. Forecast exact ingredient demand to eradicate food waste entirely.',
    icon: BarChart3,
    metric: '-32%',
    metricLabel: 'Food Waste Reduction',
    highlights: ['Automated wholesale carting', 'Direct POS ledger sync', 'Client metabolic group orders']
  },
  {
    id: 'prediction',
    title: 'Predictive Metabolic AI',
    subtitle: 'Bio-Adaptive Wellness',
    description: 'Leverages continuous glucose monitoring (CGM) and fitness rings to predict metabolic spikes 4 hours in advance and suggest corrective menu choices.',
    icon: Brain,
    metric: '4 hrs',
    metricLabel: 'Proactive Alert buffer',
    highlights: ['Insulin spike warnings', 'Wearable telemetry mapping', 'Heart-rate-to-macro adaptive feedback']
  },
  {
    id: 'api',
    title: 'Enterprise API Rails',
    subtitle: 'Infrastructure For Future Food',
    description: 'Connect hospital EHR systems directly with local meal prep companies. Empower doctors to write actual dietary prescriptions compiled automatically.',
    icon: Terminal,
    metric: '100%',
    metricLabel: 'HL7 / FHIR Compatible',
    highlights: ['Direct EHR digital prescribing', 'Secure HIPAA patient data vaults', 'Webhooks for meal dispatches']
  }
];

export default function AIFeatures() {
  const [selectedId, setSelectedId] = useState<string>('vision');

  const activeFeature = features.find(f => f.id === selectedId) || features[0];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Interlocking Feature Buttons */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="mb-4">
            <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-wider">
              Autonomous Systems
            </span>
            <h3 className="font-display text-2xl font-black text-neutral-900 dark:text-neutral-100 mt-1">
              Engineered Core Capabilities
            </h3>
          </div>

          {features.map((f) => {
            const FIcon = f.icon;
            const isSelected = selectedId === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setSelectedId(f.id)}
                className={`w-full text-left p-4 rounded-xl transition-all border ${
                  isSelected 
                    ? 'bg-white dark:bg-white/5 shadow-lg border-emerald-500/30 dark:border-white/10' 
                    : 'bg-transparent hover:bg-neutral-50 dark:hover:bg-white/5 border-transparent'
                } flex items-start gap-4 group`}
              >
                <div className={`p-2.5 rounded-lg border transition-colors ${
                  isSelected 
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 border-emerald-200/20' 
                    : 'bg-neutral-50 dark:bg-white/5 text-neutral-400 border-black/5 dark:border-white/10 group-hover:text-neutral-600 dark:group-hover:text-neutral-300'
                }`}>
                  <FIcon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                    {f.title}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-1">
                    {f.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Detailed Tech Readout card with Glass effects */}
        <div className="lg:col-span-7 h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur-xl border border-neutral-200/50 dark:border-white/10 flex flex-col justify-between h-full min-h-[380px] relative overflow-hidden"
            >
              {/* Mesh background effect */}
              <div className="absolute top-0 right-0 h-48 w-48 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b border-neutral-100 dark:border-white/5">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                      {activeFeature.subtitle}
                    </span>
                    <h3 className="font-display text-xl font-bold text-neutral-900 dark:text-neutral-100 mt-0.5">
                      {activeFeature.title}
                    </h3>
                  </div>
                  
                  {/* Metric Pill */}
                  <div className="text-right">
                    <div className="font-mono text-lg font-black text-emerald-500 dark:text-emerald-400">
                      {activeFeature.metric}
                    </div>
                    <div className="text-[8px] font-mono text-neutral-400 uppercase leading-none mt-0.5">
                      {activeFeature.metricLabel}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                  {activeFeature.description}
                </p>

                {/* Checklist Highlights */}
                <div>
                  <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold mb-3">
                    Key Implementation Vectors
                  </h4>
                  <ul className="space-y-2.5">
                    {activeFeature.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs text-neutral-700 dark:text-neutral-300">
                        <div className="h-5 w-5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 flex items-center justify-center border border-emerald-200/20">
                          <Check className="h-3 w-3" />
                        </div>
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Developer Telemetry Logs at bottom */}
              <div className="mt-8 pt-4 border-t border-neutral-100 dark:border-white/5 flex items-center justify-between font-mono text-[9px] text-neutral-400 dark:text-neutral-500">
                <div className="flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-emerald-500" />
                  <span>NODE: US-EAST-CORE-1</span>
                </div>
                <div>STATE: INSTANTIATED</div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
