import React, { useState } from 'react';
import { Calendar, Shield, Gavel, Hammer, Landmark, Rocket, Sparkles, CheckCircle2 } from 'lucide-react';

export default function PlaybookTimeline() {
  const playbookPhases = [
    {
      id: 'prebuild',
      icon: Landmark,
      title: 'Pre-Build Legal & Company Setup',
      timeline: 'Day -14 to Day 0',
      description: 'Establishing parent entity corporate structures, trademark protections, and intellectual property compliance under Nigerian law (NDPA 2023 & NIPPS).',
      objectives: [
        'CAC incorporation of "Zuennokk Technologies Ltd"',
        'Trademarks filed for "Zuennokk" and "BuildConnect" (Class 35 & 42)',
        'Domain assets secured (*.ng, *.com, *.com.ng)',
        'Founder Vesting agreements and NDA structures drafted',
        'FIRS tax registration (TIN) & data privacy policy compliant'
      ]
    },
    {
      id: 'phase1',
      icon: Hammer,
      title: 'Phase 1: Core Foundation',
      timeline: 'Day 1 to Day 28',
      description: 'Developing the infrastructure, user profiles, matching systems, and job databases.',
      objectives: [
        'Initialize backend systems, databases, and private GitHub repositories',
        'Implement authentication flows (SMS/OTP validation)',
        'Build core job posting matrices and match filters',
        'Create user profile types (Employer and technician variants)',
        'Run security diagnostics and system stress-testing'
      ]
    },
    {
      id: 'phase2',
      icon: Shield,
      title: 'Phase 2: Trust & Escrow Systems',
      timeline: 'Day 29 to Day 56',
      description: 'Integrating national ID validation, guarantor loops, and secure payout escrow smart payment systems.',
      objectives: [
        'Integrate third-party NIN and ID verification APIs',
        'Build physical guarantor check loops and worker skill tests',
        'Implement Paystack corporate payment collection gateway',
        'Establish automated escrow lock/release system logic',
        'Deploy review & rating system locked to verified matches'
      ]
    },
    {
      id: 'phase3',
      icon: Rocket,
      title: 'Phase 3: Beta Testing & Public Launch',
      timeline: 'Day 57 to Day 90',
      description: 'Deploying initial closed testing pools on site locations in Lekki and Ikoyi before scaling the public release.',
      objectives: [
        'Enroll 50 builders and 200 workers into closed Lekki beta trials',
        'Run system performance tests and transaction audits',
        'Launch administrator management and dispute resolution portals',
        'Publish BuildConnect App on Google Play Store',
        'Initiate public Go-To-Market campaigns across Lagos sites'
      ]
    }
  ];

  const [activePhaseId, setActivePhaseId] = useState('prebuild');

  const activePhase = playbookPhases.find(p => p.id === activePhaseId);

  return (
    <section id="playbook" className="py-24 px-6 bg-zuennokk-navy/5 border-t border-b border-white/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="px-4 py-1.5 rounded-full bg-zuennokk-blue/10 border border-zuennokk-blue/20 text-xs font-semibold text-zuennokk-blue tracking-wider uppercase inline-block mb-3">
            Execution Roadmap
          </span>
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-white mb-4">
            90-Day Launch Playbook
          </h2>
          <p className="text-zuennokk-gray text-base leading-relaxed">
            Zuennokk Technologies executes with precision. Explore our flagship launch roadmap, moving systematically from legal frameworks to Lagos-wide scale.
          </p>
        </div>

        {/* Timeline selection layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Timeline steps navigator (Left) */}
          <div className="lg:col-span-5 flex flex-col gap-4 relative">
            {/* Vertial connector line */}
            <div className="absolute left-[31px] top-6 bottom-6 w-0.5 bg-white/5 hidden lg:block"></div>

            {playbookPhases.map((phase, idx) => {
              const Icon = phase.icon;
              const isActive = activePhaseId === phase.id;
              return (
                <button
                  key={phase.id}
                  onClick={() => setActivePhaseId(phase.id)}
                  className={`text-left flex items-start gap-4 p-4 rounded-2xl border transition-all duration-300 relative z-10 ${
                    isActive 
                      ? 'bg-zuennokk-navy border-zuennokk-blue shadow-lg shadow-zuennokk-blue/10 translate-x-2' 
                      : 'bg-zuennokk-navy/10 border-white/5 hover:bg-zuennokk-navy/20 hover:border-white/10'
                  }`}
                >
                  {/* Step Number/Icon */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                    isActive 
                      ? 'bg-zuennokk-blue border-zuennokk-blue text-white shadow-md' 
                      : 'bg-zuennokk-dark border-white/5 text-zuennokk-gray'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <span className="text-[10px] text-zuennokk-gray font-semibold block uppercase tracking-wider mb-0.5">
                      Phase 0{idx} • {phase.timeline}
                    </span>
                    <h3 className="font-space font-bold text-sm sm:text-base text-white">
                      {phase.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Phase detail view (Right) */}
          <div className="lg:col-span-7 bg-zuennokk-navy/20 border border-white/5 rounded-3xl p-6 sm:p-8 relative min-h-[380px] flex flex-col justify-between">
            <div className="flex flex-col gap-6">
              
              {/* Header */}
              <div className="flex justify-between items-start pb-4 border-b border-white/5">
                <div>
                  <span className="text-[10px] text-zuennokk-blue font-bold tracking-wider uppercase block mb-1">
                    {activePhase.timeline}
                  </span>
                  <h3 className="font-space font-bold text-xl text-white">
                    {activePhase.title}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-zuennokk-blue/10 border border-zuennokk-blue/20 flex items-center justify-center text-zuennokk-blue">
                  <activePhase.icon className="w-5 h-5" />
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-zuennokk-gray leading-relaxed">
                {activePhase.description}
              </p>

              {/* Objective items */}
              <div>
                <h4 className="text-xs font-semibold text-zuennokk-gray uppercase tracking-wider mb-3">
                  Key Milestones & Deliverables
                </h4>
                <div className="flex flex-col gap-3">
                  {activePhase.objectives.map((obj, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zuennokk-gray">
                      <CheckCircle2 className="w-4 h-4 text-zuennokk-blue shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Micro details stamp */}
            <div className="flex items-center gap-2 text-[10px] text-white/40 border-t border-white/5 pt-4 mt-6">
              <Sparkles className="w-3.5 h-3.5 text-zuennokk-blue" />
              <span>Extracted directly from Zuennokk internal launch playbooks.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
