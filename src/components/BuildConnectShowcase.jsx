import React, { useState, useEffect } from 'react';
import { UserCheck, Shield, MapPin, Star, Play, Sparkles } from 'lucide-react';

export default function BuildConnectShowcase() {
  const features = [
    {
      icon: UserCheck,
      title: 'Guarantor & ID Verification',
      description: 'Every worker is verified with national databases (NIN), rigorous skill validation tests, and physical guarantor checks to ensure absolute safety and capability.'
    },
    {
      icon: Shield,
      title: 'Secure Escrow Payments',
      description: 'Employers fund the contract into a secure escrow system before work begins. Payments are immediately released to the worker once milestones are completed and approved.'
    },
    {
      icon: MapPin,
      title: 'GPS Site Check-ins',
      description: 'Location-based verification ensures workers are physically at the construction site. Check-ins require GPS confirmation and daily work-progress photo uploads.'
    },
    {
      icon: Star,
      title: 'Transparent Ratings & Reviews',
      description: 'Reviews are locked to verified contracts. Workers build digital credentials with every job, helping skilled professionals earn more and command top market rates.'
    }
  ];

  // Simulated live event feed for the right-hand dashboard mockup
  const [logs, setLogs] = useState([
    { id: 1, text: 'Employer funded escrow ₦42,500', time: 'Just now', type: 'escrow' },
    { id: 2, text: 'Emeka K. (Electrician) checked in at Ikoyi', time: '2 mins ago', type: 'checkin' },
    { id: 3, text: 'Worker verification approved: Fatima A. (Plumber)', time: '5 mins ago', type: 'verify' }
  ]);

  useEffect(() => {
    const mockEvents = [
      { text: 'Employer posted job: Painter needed in Lekki', type: 'post' },
      { text: 'Escrow released: ₦24,000 to Tunde S.', type: 'escrow' },
      { text: 'GPS verified: Adebola O. checked in at Lekki site', type: 'checkin' },
      { text: 'Guarantor approved for John D. (Mason)', type: 'verify' }
    ];

    const interval = setInterval(() => {
      const randomEvent = mockEvents[Math.floor(Math.random() * mockEvents.length)];
      const timestamp = 'Just now';
      
      setLogs((prevLogs) => [
        { id: Date.now(), text: randomEvent.text, time: timestamp, type: randomEvent.type },
        ...prevLogs.slice(0, 2)
      ]);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="buildconnect" className="py-24 px-6 bg-zuennokk-navy/10 border-t border-b border-white/5 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-zuennokk-blue/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Side: Product Copy */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <span className="px-4 py-1.5 rounded-full bg-zuennokk-blue/10 border border-zuennokk-blue/20 text-xs font-semibold text-zuennokk-blue tracking-wider uppercase inline-block w-fit">
            Flagship Product
          </span>
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-white leading-tight">
            BuildConnect Nigeria
          </h2>
          <p className="text-zuennokk-gray text-base leading-relaxed max-w-xl">
            The trusted digital marketplace for Africa\'s construction industry. Verified technicians, secure escrow payments, location verification, and reputational indexes in a single platform.
          </p>

          <div className="flex flex-col gap-6 mt-4">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-zuennokk-navy border border-white/5 flex items-center justify-center text-zuennokk-blue group-hover:bg-zuennokk-blue group-hover:text-white transition-all duration-300 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-space font-semibold text-base text-white mb-1 group-hover:text-zuennokk-blue transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-zuennokk-gray leading-relaxed max-w-md">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-4 mt-6">
            <button className="px-6 py-3.5 rounded-xl bg-zuennokk-blue hover:bg-zuennokk-blueHover text-white font-semibold transition-all shadow-lg shadow-zuennokk-blue/10 flex items-center gap-2 hover:-translate-y-0.5">
              <Play className="w-4 h-4 fill-current" />
              Download on Google Play
            </button>
          </div>
        </div>

        {/* Right Side: Visual Dashboard Panel */}
        <div className="lg:col-span-6">
          <div className="bg-zuennokk-navy/35 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
              <div>
                <span className="text-[10px] text-zuennokk-gray uppercase font-semibold">Live System Network</span>
                <h4 className="font-space font-bold text-white text-base">Lagos Dashboard</h4>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zuennokk-mint/15 text-zuennokk-mint text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-zuennokk-mint animate-pulse"></span>
                Connected
              </div>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-zuennokk-darker/60 rounded-2xl p-4 border border-white/5 text-center">
                <span className="text-[10px] text-zuennokk-gray block mb-1">TOTAL WORKERS</span>
                <span className="font-space font-bold text-lg text-white">5,247</span>
              </div>
              <div className="bg-zuennokk-darker/60 rounded-2xl p-4 border border-white/5 text-center">
                <span className="text-[10px] text-zuennokk-gray block mb-1">EMPLOYERS</span>
                <span className="font-space font-bold text-lg text-white">218</span>
              </div>
              <div className="bg-zuennokk-darker/60 rounded-2xl p-4 border border-white/5 text-center">
                <span className="text-[10px] text-zuennokk-gray block mb-1">JOB MATCHES</span>
                <span className="font-space font-bold text-lg text-white">1,083</span>
              </div>
            </div>

            {/* Live activity logs */}
            <div className="bg-zuennokk-darker/40 rounded-2xl p-4 border border-white/5 mb-6">
              <h5 className="text-xs font-semibold text-zuennokk-gray uppercase tracking-wider mb-3">Live Feed Activity</h5>
              <div className="flex flex-col gap-3 min-h-[140px]">
                {logs.map((log) => (
                  <div key={log.id} className="flex justify-between items-start gap-4 text-xs border-b border-white/5 pb-2.5 last:border-0 last:pb-0 transition-all duration-300">
                    <div className="flex gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                        log.type === 'escrow' 
                          ? 'bg-zuennokk-blue' 
                          : log.type === 'checkin' 
                          ? 'bg-zuennokk-mint' 
                          : log.type === 'verify' 
                          ? 'bg-zuennokk-amber' 
                          : 'bg-zuennokk-gray'
                      }`}></span>
                      <span className="text-zuennokk-gray text-left line-clamp-1">{log.text}</span>
                    </div>
                    <span className="text-[10px] text-white/40 shrink-0">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Growth Graph illustration */}
            <div className="bg-zuennokk-darker/40 rounded-2xl p-4 border border-white/5">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold text-zuennokk-gray">Match Growth (Weekly)</span>
                <span className="text-xs text-zuennokk-mint font-bold">+23.8%</span>
              </div>
              {/* Fake Chart representation */}
              <div className="h-16 flex items-end gap-1.5 pt-2">
                <div className="flex-1 bg-zuennokk-blue/20 hover:bg-zuennokk-blue h-1/4 rounded transition-all duration-200"></div>
                <div className="flex-1 bg-zuennokk-blue/20 hover:bg-zuennokk-blue h-2/5 rounded transition-all duration-200"></div>
                <div className="flex-1 bg-zuennokk-blue/20 hover:bg-zuennokk-blue h-1/3 rounded transition-all duration-200"></div>
                <div className="flex-1 bg-zuennokk-blue/20 hover:bg-zuennokk-blue h-3/5 rounded transition-all duration-200"></div>
                <div className="flex-1 bg-zuennokk-blue/20 hover:bg-zuennokk-blue h-1/2 rounded transition-all duration-200"></div>
                <div className="flex-1 bg-zuennokk-blue/20 hover:bg-zuennokk-blue h-4/5 rounded transition-all duration-200"></div>
                <div className="flex-1 bg-zuennokk-blue hover:bg-zuennokk-blue h-[90%] rounded transition-all duration-200"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
