import React, { useState } from 'react';
import { HardHat, Radio, GraduationCap, Brain, Shield, Clock, Zap, Cpu, Sparkles } from 'lucide-react';

export default function Pillars() {
  const pillarsData = [
    {
      id: 'construction',
      icon: HardHat,
      title: 'Construction Tech',
      tagline: 'Empowering Nigeria\'s Informal Work Force',
      description: 'Building tools that verify skills, secure payments, and establish trust in the informal construction sector. Our flagship product, BuildConnect, connects contractors with plumbers, electricians, masons, and carpenters seamlessly.',
      status: 'Live Now',
      statusType: 'live',
      details: [
        'Vetted profiles with NIN verification',
        'Secure multi-party escrow payments',
        'Attendance tracking with location check-in',
        'Reputation systems built on reviews'
      ]
    },
    {
      id: 'media',
      icon: Radio,
      title: 'Digital Media',
      tagline: 'Amplifying Africa\'s Tech & Innovation Narrative',
      description: 'Creating localized content networks, educational series, and documentary features that document technological evolution and startup narratives across key African markets.',
      status: 'Coming 2027',
      statusType: 'soon',
      details: [
        'Founder interview series and case studies',
        'Vocational training podcast channels',
        'Interactive tech newsletters',
        'African builder highlight features'
      ]
    },
    {
      id: 'education',
      icon: GraduationCap,
      title: 'Vocational Tech Ed',
      tagline: 'Closing the Informal Skills Gap',
      description: 'Developing mobile-first vocational educational hubs, skill certification pipelines, and structured apprentice-to-master verification frameworks to upskill technicians.',
      status: 'Coming 2027',
      statusType: 'soon',
      details: [
        'Micro-certification credentials via mobile',
        'Apprentice tracker and guarantor validation',
        'Safety training and compliance courses',
        'Practical trade workshops'
      ]
    },
    {
      id: 'ai',
      icon: Brain,
      title: 'AI Innovation',
      tagline: 'Intelligence Tailored for Local Ecosystems',
      description: 'Building custom algorithms, machine-learning matching engines, voice-to-text SMS booking systems, and offline-capable artificial intelligence tools for local industries.',
      status: 'Roadmap',
      statusType: 'future',
      details: [
        'Dynamic labor rate forecasting models',
        'Offline SMS/USSD conversational matching AI',
        'Automated quality-scoring indexes',
        'Image-based work quality verification'
      ]
    }
  ];

  const [activeTab, setActiveTab] = useState('construction');

  const activePillar = pillarsData.find(p => p.id === activeTab);

  return (
    <section id="pillars" className="py-24 px-6 bg-zuennokk-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-zuennokk-blue/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="px-4 py-1.5 rounded-full bg-zuennokk-blue/10 border border-zuennokk-blue/20 text-xs font-semibold text-zuennokk-blue tracking-wider uppercase inline-block mb-3">
            Our Vision
          </span>
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-white mb-4">
            Four Pillars. One Mission.
          </h2>
          <p className="text-zuennokk-gray text-base leading-relaxed">
            Zuennokk Technologies is building the underlying digital foundation to power Africa's vocational growth, scaling trust across four interconnected sectors.
          </p>
        </div>

        {/* Tab Selection Row (Responsive grid) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {pillarsData.map((pillar) => {
            const Icon = pillar.icon;
            const isActive = activeTab === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => setActiveTab(pillar.id)}
                className={`p-5 rounded-2xl border text-left flex flex-col gap-4 transition-all duration-300 ${
                  isActive 
                    ? 'bg-zuennokk-navy border-zuennokk-blue shadow-lg shadow-zuennokk-blue/10' 
                    : 'bg-zuennokk-navy/20 border-white/5 hover:bg-zuennokk-navy/40'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  isActive ? 'bg-zuennokk-blue text-white' : 'bg-zuennokk-navy text-zuennokk-gray'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-space font-semibold text-sm text-white mb-1">{pillar.title}</h3>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    pillar.statusType === 'live' 
                      ? 'bg-zuennokk-mint/15 text-zuennokk-mint' 
                      : pillar.statusType === 'soon' 
                      ? 'bg-zuennokk-blue/15 text-zuennokk-blue' 
                      : 'bg-zuennokk-gray/15 text-zuennokk-gray'
                  }`}>
                    {pillar.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tab Showcase Card */}
        <div className="bg-zuennokk-navy/30 border border-white/5 rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Tab Details */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-zuennokk-blue/10 border border-zuennokk-blue/20 flex items-center justify-center text-zuennokk-blue">
                  <activePillar.icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-zuennokk-gray block uppercase tracking-wider font-semibold">Active Pillar</span>
                  <h3 className="font-space font-bold text-2xl text-white">{activePillar.title}</h3>
                </div>
              </div>

              <h4 className="text-lg font-space font-medium text-zuennokk-blue">
                {activePillar.tagline}
              </h4>

              <p className="text-zuennokk-gray leading-relaxed text-sm sm:text-base">
                {activePillar.description}
              </p>

              {/* Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/5">
                {activePillar.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-zuennokk-gray">
                    <Sparkles className="w-4 h-4 text-zuennokk-blue shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tab Visual Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm rounded-2xl bg-gradient-to-br from-zuennokk-navy to-zuennokk-dark border border-white/10 p-6 flex flex-col gap-6 relative overflow-hidden shadow-2xl">
                {/* Background glow overlay */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-zuennokk-blue/10 rounded-full blur-2xl"></div>

                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zuennokk-gray tracking-wider uppercase font-semibold">System Diagnostics</span>
                  <span className="w-2 h-2 rounded-full bg-zuennokk-mint"></span>
                </div>

                {/* Display metric mockup based on active pillar */}
                {activeTab === 'construction' && (
                  <div className="flex flex-col gap-4">
                    <div className="p-4 rounded-xl bg-zuennokk-darker/60 border border-white/5">
                      <p className="text-[10px] text-zuennokk-gray mb-1">MARKETPLACE STATUS</p>
                      <h5 className="font-space font-bold text-lg text-white">BuildConnect Platform</h5>
                      <p className="text-xs text-zuennokk-mint mt-1">✓ Verified Worker Pools Configured</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-zuennokk-darker/40 border border-white/5 text-center">
                        <span className="text-[9px] text-zuennokk-gray block">ACTIVE ESCROWS</span>
                        <span className="font-space font-bold text-sm text-zuennokk-blue">₦1.2M+ Locked</span>
                      </div>
                      <div className="p-3 rounded-xl bg-zuennokk-darker/40 border border-white/5 text-center">
                        <span className="text-[9px] text-zuennokk-gray block">MATCH RATE</span>
                        <span className="font-space font-bold text-sm text-zuennokk-mint">94.8%</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'media' && (
                  <div className="flex flex-col gap-4">
                    <div className="p-4 rounded-xl bg-zuennokk-darker/60 border border-white/5">
                      <p className="text-[10px] text-zuennokk-gray mb-1">AUDIO/VIDEO HUBS</p>
                      <h5 className="font-space font-bold text-lg text-white">Education & Stories</h5>
                      <p className="text-xs text-zuennokk-blue mt-1">🕒 Under Production (2027)</p>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-zuennokk-darker/40 border border-white/5">
                      <Clock className="w-4 h-4 text-zuennokk-blue shrink-0" />
                      <span className="text-[10px] text-zuennokk-gray">Pre-production plan registered with legal.</span>
                    </div>
                  </div>
                )}

                {activeTab === 'education' && (
                  <div className="flex flex-col gap-4">
                    <div className="p-4 rounded-xl bg-zuennokk-darker/60 border border-white/5">
                      <p className="text-[10px] text-zuennokk-gray mb-1">CERTIFICATION ENGINES</p>
                      <h5 className="font-space font-bold text-lg text-white">Vocational Academy</h5>
                      <p className="text-xs text-zuennokk-blue mt-1">🕒 Curriculum In Review (2027)</p>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-zuennokk-darker/40 border border-white/5">
                      <Cpu className="w-4 h-4 text-zuennokk-blue shrink-0" />
                      <span className="text-[10px] text-zuennokk-gray">MOU discussions with local trade unions ongoing.</span>
                    </div>
                  </div>
                )}

                {activeTab === 'ai' && (
                  <div className="flex flex-col gap-4">
                    <div className="p-4 rounded-xl bg-zuennokk-darker/60 border border-white/5">
                      <p className="text-[10px] text-zuennokk-gray mb-1">SMS MATCHING MODELS</p>
                      <h5 className="font-space font-bold text-lg text-white">Conversational AI Engine</h5>
                      <p className="text-xs text-zuennokk-gray mt-1">🕒 Research Phase (Roadmap)</p>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-zuennokk-darker/40 border border-white/5">
                      <Zap className="w-4 h-4 text-zuennokk-blue shrink-0" />
                      <span className="text-[10px] text-zuennokk-gray">Developing light matching matrix for USSD fallback.</span>
                    </div>
                  </div>
                )}

                {/* Footer brand stamp */}
                <div className="flex justify-between items-center text-[9px] text-zuennokk-gray border-t border-white/5 pt-3">
                  <span>ZU-PILLAR-0{pillarsData.findIndex(p => p.id === activeTab) + 1}</span>
                  <span>PRODUCT CODE: ZN-TECH</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
