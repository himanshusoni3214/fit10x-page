import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, Layers, Zap, Database, LineChart, 
  Terminal, ShieldCheck, ChevronRight, HardDrive, Network
} from 'lucide-react';

interface ArchTier {
  id: string;
  name: string;
  shortLabel: string;
  icon: any;
  tech: string;
  throughput: string;
  latency: string;
  description: string;
  payload: string;
}

const tiers: ArchTier[] = [
  {
    id: 'ai_engine',
    name: 'Fit10X Deep Vision Visionary AI',
    shortLabel: 'AI Vision Engine',
    icon: Cpu,
    tech: 'TensorRT / Custom Vision Transformer',
    throughput: '8,400 scans/sec',
    latency: '110ms',
    description: 'Ingests real-time optical streams or wearable continuous sensor feeds. Runs pixel-segmentation matrices to isolate food compounds.',
    payload: '{"raw_rgba": "BufferStream", "optical_depth_mapping": "true"}'
  },
  {
    id: 'intel',
    name: 'Nutrition Molecular Intelligence DB',
    shortLabel: 'Nutrition Intel',
    icon: Database,
    tech: 'In-Memory Key-Value / Vector Embeddings',
    throughput: '12.4M items mapped',
    latency: '14ms',
    description: 'A molecular-grade nutritional repository cross-referencing food structures with metabolic metrics, oils, raw elements, and mineral weights.',
    payload: '{"ingredient_compounds": ["Omega-3", "Magnesium", "Lutein"]}'
  },
  {
    id: 'recommend',
    name: 'Adaptive Bio-Recommendation Core',
    shortLabel: 'Recommendation Core',
    icon: Zap,
    tech: 'Contextual Multi-Armed Bandits',
    throughput: '500k profiles synced',
    latency: '45ms',
    description: 'Tracks user biological history, glucose spikes, and calorie targets. Computes optimal dishes matching their micro-nutritional voids.',
    payload: '{"recommended_dishes": ["m1", "m3"], "override_flag": false}'
  },
  {
    id: 'marketplace',
    name: 'Transactional Supplier Marketplace POS',
    shortLabel: 'Marketplace Rails',
    icon: Layers,
    tech: 'Kafka Event Streams / Ledger DB',
    throughput: '99.99% Up-time SLA',
    latency: '80ms',
    description: 'Integrates kitchen point-of-sale systems, restaurant cooking calendars, and organic wholesale distributors directly inside a unified checkout API.',
    payload: '{"marketplace_cart": [{"id": "m1", "qty": 1}], "payment": "Stripe"}'
  },
  {
    id: 'analytics',
    name: 'Metabolic & Historical Analytics Tracker',
    shortLabel: 'Metabolic Analytics',
    icon: LineChart,
    tech: 'Time-Series DB / ClickHouse Cluster',
    throughput: '4.8B data points logged',
    latency: '8ms',
    description: 'Tracks long-term biometrics, patient dietary compliance logs, daily calorie streaks, and glucose stabilization indexes over a secure timeline.',
    payload: '{"patient_hba1c_curve": [5.6, 5.4], "compliance_rate": "98.2%"}'
  },
  {
    id: 'apis',
    name: 'Enterprise EHR Ingestion & Hospital APIs',
    shortLabel: 'Hospital EHR API',
    icon: Terminal,
    tech: 'GraphQL / FHIR HL7 secure endpoints',
    throughput: 'HIPAA compliant',
    latency: '200ms',
    description: 'Enables doctors, hospital practitioners, and corporate insurance syndicates to write direct nutritional prescriptions synced with clinical charts.',
    payload: '{"ehr_patient_id": "892-FD-90", "fhir_consent_signed": true}'
  }
];

export default function TechArchitecture() {
  const [hoveredTier, setHoveredTier] = useState<string | null>('ai_engine');

  const activeTier = tiers.find(t => t.id === hoveredTier) || tiers[0];

  return (
    <div className="w-full">
      <div className="text-center mb-12">
        <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-wider">
          Unified Platform Fabric
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-100 mt-1">
          The Fit10X System Architecture
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto mt-2">
          An end-to-end biological and logistical software pipe processing food as code.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Pipeline visualizer stack */}
        <div className="lg:col-span-6 flex flex-col gap-3 relative">
          
          {/* Animated signal line traversing downwards */}
          <div className="absolute left-[34px] top-6 bottom-6 w-[2px] bg-neutral-200 dark:bg-neutral-800 z-0 hidden sm:block" />

          {tiers.map((t, idx) => {
            const TIcon = t.icon;
            const isHovered = hoveredTier === t.id;
            return (
              <div 
                key={t.id}
                onMouseEnter={() => setHoveredTier(t.id)}
                className={`relative p-3.5 rounded-2xl cursor-pointer transition-all border flex items-center gap-4 ${
                  isHovered 
                    ? 'bg-white dark:bg-neutral-900/60 shadow-lg border-emerald-500/30 translate-x-2' 
                    : 'bg-transparent hover:bg-neutral-50/40 dark:hover:bg-neutral-900/10 border-transparent'
                }`}
              >
                {/* Node bubble */}
                <div className={`h-11 w-11 rounded-full border flex items-center justify-center shrink-0 z-10 transition-colors ${
                  isHovered 
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/15' 
                    : 'bg-white dark:bg-neutral-950 text-neutral-400 border-neutral-200 dark:border-neutral-800'
                }`}>
                  <TIcon className="h-5 w-5" />
                </div>

                <div className="flex-grow">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] text-neutral-400">0{idx + 1}.</span>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{t.shortLabel}</h4>
                  </div>
                  <div className="flex gap-4 mt-0.5 font-mono text-[9px] text-neutral-400">
                    <span>Tech: {t.tech.split(' / ')[0]}</span>
                    <span className="text-emerald-500">Latency: {t.latency}</span>
                  </div>
                </div>

                <ChevronRight className={`h-4 w-4 text-neutral-300 transition-transform ${isHovered ? 'translate-x-1 text-emerald-500' : ''}`} />
              </div>
            );
          })}
        </div>

        {/* Right Side: High fidelity system logs & inspector card */}
        <div className="lg:col-span-6 h-full">
          <div className="rounded-2xl p-6 bg-neutral-900 dark:bg-black border border-neutral-800/80 shadow-xl font-mono text-neutral-300 min-h-[380px] flex flex-col justify-between relative overflow-hidden">
            
            {/* Terminal Top bar */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800 mb-6">
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="text-[10px] text-neutral-500 ml-2">fit10x_inspect.sh</span>
              </div>
              <span className="text-[9px] text-neutral-500 flex items-center gap-1">
                <Network className="h-3 w-3" /> SECURE CONSOLE
              </span>
            </div>

            {/* Dynamic system info readout */}
            <div className="space-y-4 flex-grow">
              <div className="space-y-1">
                <div className="text-[10px] text-neutral-500"># PLATFORM TIER SELECT</div>
                <div className="text-sm font-bold text-emerald-400 flex items-center gap-1">
                  &gt; {activeTier.name}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-[10px] bg-neutral-950/80 p-3 rounded-lg border border-neutral-800/40">
                <div>
                  <span className="text-neutral-500">CORE IMPLEMENTATION:</span>
                  <div className="text-neutral-200 mt-0.5">{activeTier.tech}</div>
                </div>
                <div>
                  <span className="text-neutral-500">TELEMETRY BENCHMARK:</span>
                  <div className="text-emerald-400 mt-0.5">{activeTier.throughput}</div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] text-neutral-500"># FUNCTION DESCRIPTION</div>
                <p className="text-xs text-neutral-300 leading-relaxed font-sans font-medium">
                  {activeTier.description}
                </p>
              </div>

              {/* JSON Mock payload block */}
              <div className="space-y-1 pt-2">
                <div className="text-[10px] text-neutral-500"># SAMPLE API RAW RESPONSE PAYLOAD</div>
                <pre className="text-[10px] text-sky-400 bg-black p-3 rounded-lg overflow-x-auto border border-neutral-800/50">
                  {JSON.stringify(JSON.parse(activeTier.payload), null, 2)}
                </pre>
              </div>
            </div>

            {/* Telemetry footer status */}
            <div className="pt-4 border-t border-neutral-800 mt-6 flex justify-between items-center text-[9px] text-neutral-500">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                <span>PHIPA / HIPAA CERTIFIED</span>
              </div>
              <span className="text-emerald-500 font-bold">STATE: COMPLIANT</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
