import React from 'react';
import { 
  Building2, HeartPulse, Activity, ShieldAlert, CheckCircle, 
  UserCheck, Shield, ChevronRight, FileSpreadsheet, Users
} from 'lucide-react';

export default function CorporateHealthcare() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Bento: Corporate Wellness (HR / Insurance) */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900/35 border border-neutral-200/50 dark:border-neutral-800/50 flex flex-col justify-between hover:border-emerald-500/20 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-40 w-40 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 border border-emerald-200/10">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 font-bold">
                  Corporate Enterprise
                </span>
                <h3 className="font-display text-xl font-bold text-neutral-900 dark:text-neutral-100 mt-0.5">
                  Reduce Healthcare Premiums
                </h3>
              </div>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
              Empower your employees with unified, automated AI meal planning synced directly with corporate cafeteria menus and custom health vouchers. Lower metabolic claim metrics, drive retention, and negotiate lowered healthcare premiums.
            </p>

            {/* Benefit Checklists */}
            <div className="space-y-3">
              {[
                { title: 'Healthy Workforce', desc: 'Personalized AI caloric plans integrated directly with grocery lists.' },
                { title: 'Employee Challenges', desc: 'Engagement via metabolic milestones, gamified steps, and wellness rewards.' },
                { title: 'Aggregate Reports', desc: 'Fully anonymized biometric health score insights tracking HR KPIs.' },
                { title: 'Insurance Partnerships', desc: 'Secure premium cost reductions backed by verified client nutrition records.' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-2.5">
                  <div className="h-5 w-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/5">
                    <CheckCircle className="h-3 w-3" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{item.title}</h4>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-neutral-100 dark:border-neutral-900/60 mt-8 flex items-center justify-between">
            <span className="text-[10px] font-mono text-neutral-400 flex items-center gap-1.5">
              <Users className="h-4 w-4" /> HIPAA SAFE SECURITY
            </span>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500 hover:text-emerald-600 transition-colors">
              Request HR Booklet <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Bento: Healthcare Providers (Doctors / Hospitals) */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900/35 border border-neutral-200/50 dark:border-neutral-800/50 flex flex-col justify-between hover:border-emerald-500/20 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-40 w-40 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-500 border border-blue-200/10">
                <HeartPulse className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 font-bold">
                  Clinical Integration
                </span>
                <h3 className="font-display text-xl font-bold text-neutral-900 dark:text-neutral-100 mt-0.5">
                  Prescribe Nutrition Directly
                </h3>
              </div>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
              Empower physicians, hospital dietitians, and diabetes care managers to write structured nutritional directives instantly. Food plans automatically fulfill via direct supplier APIs, boosting patient therapeutic compliance.
            </p>

            {/* Healthcare checklist */}
            <div className="space-y-3">
              {[
                { title: 'Metabolic Focus Plans', desc: 'Specialized modules built for Type-2 Diabetes, CVD, hypertension and obesity.' },
                { title: 'Clinical Dashboard', desc: 'Secure medical portal tracking macro ingestion trends and HbA1c curves.' },
                { title: 'Frictionless Compliance', desc: 'Prescribed food is automatically prepared and shipped to the patient’s porch.' },
                { title: 'Dietitian Oversight', desc: 'Interactive co-pilot allowing registered nutritionists to override food rules.' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-2.5">
                  <div className="h-5 w-5 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0 mt-0.5 border border-blue-500/5">
                    <CheckCircle className="h-3 w-3" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{item.title}</h4>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-neutral-100 dark:border-neutral-900/60 mt-8 flex items-center justify-between">
            <span className="text-[10px] font-mono text-neutral-400 flex items-center gap-1.5">
              <Shield className="h-4 w-4" /> HL7 / FHIR EHR SYNC
            </span>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-blue-500 hover:text-blue-600 transition-colors">
              Clinical Integration Guide <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
