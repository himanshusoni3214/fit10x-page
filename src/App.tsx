import React, { useState } from 'react';
import Header from './components/Header';
import NetworkCanvas from './components/NetworkCanvas';
import InteractiveDashboard from './components/InteractiveDashboard';
import TrustNumbers from './components/TrustNumbers';
import GlobeAnimation from './components/GlobeAnimation';
import AIFeatures from './components/AIFeatures';
import Investors from './components/Investors';
import VendorSection from './components/VendorSection';
import CorporateHealthcare from './components/CorporateHealthcare';
import Marketplace from './components/Marketplace';
import TechArchitecture from './components/TechArchitecture';
import Roadmap from './components/Roadmap';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { 
  Sparkles, ArrowRight, ShieldCheck, Mail, Check, 
  HelpCircle, ChevronRight, MessageSquare, AlertCircle, X
} from 'lucide-react';

export default function App() {
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalRole, setModalRole] = useState<string>('Partner');
  const [emailInput, setEmailInput] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const openDemoModal = (role: string = 'Partner') => {
    setModalRole(role);
    setSubmitted(false);
    setEmailInput('');
    setModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#050505] text-neutral-800 dark:text-[#F5F5F7] font-sans antialiased transition-colors duration-500 overflow-x-hidden relative">
      
      {/* Elegant Dark Radial Grid Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-25" 
        style={{ 
          backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} 
      />

      {/* Elegant Dark Glow Halos */}
      <div className="absolute top-[-5%] right-[-10%] w-[600px] h-[600px] bg-blue-600/5 dark:bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/5 dark:bg-emerald-500/10 blur-[110px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] left-[20%] w-[450px] h-[450px] bg-indigo-500/5 dark:bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      <Header />

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col justify-center py-24 px-6 border-b border-neutral-100 dark:border-white/5 overflow-hidden">
        
        {/* Network Canvas Particle Background */}
        <div className="absolute inset-0 z-0 opacity-40 dark:opacity-60">
          <NetworkCanvas />
        </div>

        {/* Hero Content container */}
        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-7 text-left max-w-3xl">
            
            {/* Elegant Dark Active Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-white/5 border border-emerald-500/20 dark:border-white/10 w-fit">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-500 dark:text-emerald-400">V2.0 Intelligence Core Active</span>
            </div>

            {/* Core Headline */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] text-neutral-900 dark:text-white">
              The AI Operating <br className="hidden sm:inline" />System for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-400 to-emerald-400">
                Nutrition.
              </span>
            </h1>

            {/* Structured Subheadline */}
            <p className="text-sm md:text-lg text-neutral-500 dark:text-white/50 max-w-2xl leading-relaxed">
              Every meal, restaurant, and grocery store connected into one intelligent platform. One unified clinical-grade nutrition OS powered entirely by adaptive AI.
            </p>

            {/* Hero Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button 
                onClick={() => openDemoModal('Enterprise Partner')}
                className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 dark:bg-white dark:text-black dark:hover:bg-opacity-95 text-white font-bold rounded-xl text-sm transition-transform active:scale-95 shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2 group"
              >
                Book a Demo 
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={() => openDemoModal('B2B Food Vendor')}
                className="px-8 py-4 bg-white hover:bg-neutral-50 dark:bg-white/5 dark:border dark:border-white/10 text-neutral-800 dark:text-white font-bold rounded-xl text-sm backdrop-blur-sm transition-transform active:scale-95 border border-neutral-200"
              >
                Partner With Us
              </button>
            </div>

          </div>
        </div>

        {/* Decorative Downward Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-50 dark:opacity-30">
          <span className="font-mono text-[9px] uppercase tracking-widest font-semibold text-neutral-400">EXPLORE LOGISTICS</span>
          <div className="h-6 w-[1px] bg-neutral-400 animate-pulse" />
        </div>
      </section>

      {/* TRUST METRICS SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto relative z-10">
        <TrustNumbers />
      </section>

      {/* LIVE INTERACTIVE PRODUCT ANIMATION SECTION */}
      <section id="demo" className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900">
        <div className="text-center mb-16 max-w-2xl mx-auto space-y-3">
          <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-wider">
            Live Software Simulation
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-100 tracking-tight leading-none">
            Observe the Synaptic Loop
          </h2>
          <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400">
            Click on the sequence numbers to observe how a visual meal scan updates the core database, triggers recommendations, and generates automatic wholesale supply orders.
          </p>
        </div>

        <InteractiveDashboard />
      </section>

      {/* PROBLEM & SOLUTION SECTION (GLOBE GRID) */}
      <section id="ecosystem" className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900 space-y-16">
        
        {/* Split Section: Today's Problem vs Fit10X Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Today's Problem */}
          <div className="p-8 rounded-3xl bg-neutral-50/50 dark:bg-neutral-900/10 border border-neutral-200/50 dark:border-white/5 relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 text-red-500">
                <AlertCircle className="h-5 w-5" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">The Problem</span>
              </div>
              <h3 className="font-display text-2xl font-black text-neutral-900 dark:text-neutral-100 tracking-tight leading-none">
                Today's nutrition industry is broken.
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
                All stakeholders operate in isolated silos, completely cut off from unified customer biometric states.
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-neutral-100 dark:border-neutral-900 mt-8 text-xs text-neutral-600 dark:text-neutral-300">
              {[
                { label: 'Disconnected Outlets', desc: 'Restaurants prepare generic foods with zero customization matching biometric requirements.' },
                { label: 'Nutritionists Work Manually', desc: 'Dietitians design charts on spreadsheets, disconnected from grocery logistics.' },
                { label: 'Packaged Foods are Disconnected', desc: 'Supermarkets sell processed items without structural feedback into blood sensors.' },
                { label: 'Fitness Apps Don’t Understand', desc: 'Trackers log generic calorie figures but miss dynamic restaurant ingredients.' }
              ].map((p, idx) => (
                <div key={idx} className="flex gap-2.5">
                  <span className="font-mono text-red-400 font-bold">0{idx + 1}.</span>
                  <div>
                    <h4 className="font-bold text-neutral-800 dark:text-neutral-200">{p.label}</h4>
                    <p className="mt-0.5 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fit10X Solution */}
          <div className="p-8 rounded-3xl bg-emerald-500/[0.02] dark:bg-emerald-500/[0.01] border border-emerald-500/10 relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 text-emerald-500">
                <ShieldCheck className="h-5 w-5" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">The Solution</span>
              </div>
              <h3 className="font-display text-2xl font-black text-neutral-900 dark:text-neutral-100 tracking-tight leading-none">
                Fit10X connects everything.
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
                One centralized AI Operating System acting as a secure real-time routing layer for metabolic data and supply logistics.
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-neutral-100 dark:border-neutral-900 mt-8 text-xs text-neutral-600 dark:text-neutral-300">
              {[
                { label: 'Restaurants Connected', desc: 'Kitchens cook custom recipes utilizing verified macro APIs.' },
                { label: 'Automated Dietitians', desc: 'Dietitians design protocols executed instantly through marketplace deliveries.' },
                { label: 'Real-time Biosensor Feedback', desc: 'Wearables write glucose curves updating cafeteria meal plans dynamically.' },
                { label: 'EHR Clinical Integration', desc: 'Hospitals track dietary compliance logs securely via HL7 standards.' }
              ].map((p, idx) => (
                <div key={idx} className="flex gap-2.5">
                  <span className="font-mono text-emerald-500 font-bold">0{idx + 1}.</span>
                  <div>
                    <h4 className="font-bold text-neutral-800 dark:text-neutral-200">{p.label}</h4>
                    <p className="mt-0.5 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Globe Sync visualization */}
        <GlobeAnimation />
      </section>

      {/* DETAILED CORE AI FEATURES SECTION */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900">
        <AIFeatures />
      </section>

      {/* WHY FIT10X WINS SECTION (INVESTORS) */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900">
        <Investors />
      </section>

      {/* VENDOR & KITCHEN INTEGRATION SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900">
        <VendorSection />
      </section>

      {/* HEALTHCARE & ENTERPRISE PORTALS SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900">
        <div className="text-center mb-12">
          <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-wider">
            Enterprise Solutions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-100 mt-1">
            B2B Scale Architecture
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto mt-2">
            Plugging direct clinical-grade nutrition into both commercial health insurance plans and diagnostic portals.
          </p>
        </div>
        <CorporateHealthcare />
      </section>

      {/* MARKETPLACE SECTION */}
      <section id="marketplace" className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900">
        <Marketplace />
      </section>

      {/* SYSTEM ARCHITECTURE PIPELINE */}
      <section id="architecture" className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900">
        <TechArchitecture />
      </section>

      {/* ROADMAP TIMELINE */}
      <section id="roadmap" className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900">
        <Roadmap />
      </section>

      {/* ECOSYSTEM TESTIMONIALS */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900">
        <Testimonials />
      </section>

      <Footer />

      {/* PREMIUM INTERACTIVE DEMO BOOKING MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl relative">
            <button 
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 bg-neutral-100 dark:bg-neutral-800"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {!submitted ? (
              <form onSubmit={handleModalSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-emerald-500 mb-2">
                  <Sparkles className="h-5 w-5" />
                  <h3 className="font-display font-black text-xl text-neutral-900 dark:text-neutral-100">
                    Fit10X Demo Request
                  </h3>
                </div>
                
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Submit your organization email below. Our team will provision a sandbox node matching your specific vertical requirement.
                </p>

                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-bold">
                    Organization Type / Role
                  </label>
                  <select 
                    value={modalRole} 
                    onChange={(e) => setModalRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs glass-input focus:outline-none focus:ring-1 focus:ring-emerald-500 text-neutral-800 dark:text-white"
                  >
                    <option value="Enterprise Partner">Enterprise Partner / Insurance Broker</option>
                    <option value="B2B Food Vendor">B2B Food Vendor / Kitchen Partner</option>
                    <option value="Clinical Care">Clinical Healthcare / Hospital MD</option>
                    <option value="Venture Capital">Venture Capital / Strategic Investor</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-bold">
                    Business Email Address
                  </label>
                  <div className="relative">
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. partner@apextech.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 pl-10 rounded-xl text-xs glass-input focus:outline-none focus:ring-1 focus:ring-emerald-500 text-neutral-800 dark:text-white"
                    />
                    <Mail className="h-4 w-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs shadow-lg transition-all"
                >
                  Confirm and Book Session
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/10">
                  <Check className="h-6 w-6" />
                </div>
                
                <h3 className="font-display font-black text-xl text-neutral-900 dark:text-neutral-100">
                  Request Confirmed
                </h3>
                
                <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto">
                  Thank you! We have logged your request under <span className="font-mono text-emerald-500">{emailInput}</span> matching role <span className="font-semibold text-neutral-800 dark:text-neutral-200">{modalRole}</span>. Our integration leads will reach out within 2 hours.
                </p>

                <button 
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-semibold text-xs shadow-sm"
                >
                  Close Console
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
