import React, { useState } from 'react';
import { ShieldCheck, Play, ArrowRight, Star, Clock, MapPin, CheckCircle, Lock, Smartphone, RefreshCw } from 'lucide-react';

export default function Hero() {
  const jobsData = [
    {
      id: 1,
      title: 'Mason Needed',
      rate: '₦8,500/day',
      location: 'Lekki Phase 1',
      duration: '5 days',
      workerName: 'Adebola O.',
      workerRating: '4.9',
      workerJobs: 42,
      workerType: 'Verified Mason',
      workerInitials: 'AO',
      escrowAmount: '₦42,500'
    },
    {
      id: 2,
      title: 'Electrician Required',
      rate: '₦12,000/day',
      location: 'Ikoyi, Lagos',
      duration: '3 days',
      workerName: 'Emeka K.',
      workerRating: '4.8',
      workerJobs: 29,
      workerType: 'Verified Electrician',
      workerInitials: 'EK',
      escrowAmount: '₦36,000'
    },
    {
      id: 3,
      title: 'Plumber for Project',
      rate: '₦10,000/day',
      location: 'Victoria Island',
      duration: '2 days',
      workerName: 'Fatima A.',
      workerRating: '5.0',
      workerJobs: 56,
      workerType: 'Verified Plumber',
      workerInitials: 'FA',
      escrowAmount: '₦20,000'
    }
  ];

  const [activeJobIndex, setActiveJobIndex] = useState(0);
  const [isHired, setIsHired] = useState(false);
  const [isHiring, setIsHiring] = useState(false);

  const activeJob = jobsData[activeJobIndex];

  const handleHire = () => {
    if (isHired) return;
    setIsHiring(true);
    setTimeout(() => {
      setIsHiring(false);
      setIsHired(true);
    }, 1500);
  };

  const handleJobSelect = (index) => {
    setActiveJobIndex(index);
    setIsHired(false);
    setIsHiring(false);
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 flex items-center overflow-hidden bg-gradient-to-b from-zuennokk-darker via-zuennokk-dark to-zuennokk-darker">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        {/* Glow blur effects */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-zuennokk-blue/30 blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-zuennokk-electric/20 blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* Left Side: Copy */}
        <div className="lg:col-span-7 flex flex-col gap-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 self-center lg:self-start bg-zuennokk-navy/80 border border-white/10 rounded-full px-4 py-2 text-xs font-semibold text-zuennokk-gray">
            <span className="w-2 h-2 rounded-full bg-zuennokk-mint animate-pulse"></span>
            BuildConnect Flagship App Now Live in Lagos
          </div>

          <h1 className="font-space font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white">
            Building Africa's<br />
            <span className="bg-gradient-to-r from-zuennokk-blue via-zuennokk-electric to-[#60a5fa] bg-clip-text text-transparent">
              Digital Infrastructure
            </span>
          </h1>

          <p className="text-zuennokk-gray text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Zuennokk Technologies is transforming how Africa works. We build trusted tools starting with <strong>BuildConnect</strong> — a secure marketplace matching verified construction workers with employers through escrow payments.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a 
              href="#buildconnect" 
              className="px-8 py-4 rounded-xl bg-zuennokk-blue hover:bg-zuennokk-blueHover text-white font-semibold transition-all duration-200 shadow-lg shadow-zuennokk-blue/20 flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              Explore BuildConnect
              <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#playbook" 
              className="px-8 py-4 rounded-xl bg-zuennokk-navy hover:bg-zuennokk-navy/80 border border-white/5 text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 text-zuennokk-blue fill-current" />
              90-Day Playbook
            </a>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5 max-w-md mx-auto lg:mx-0">
            <div>
              <span className="font-space font-bold text-2xl sm:text-3xl text-white block">5,000+</span>
              <span className="text-xs text-zuennokk-gray">Verified Workers</span>
            </div>
            <div>
              <span className="font-space font-bold text-2xl sm:text-3xl text-white block">200+</span>
              <span className="text-xs text-zuennokk-gray">Active Employers</span>
            </div>
            <div>
              <span className="font-space font-bold text-2xl sm:text-3xl text-white block">1,000+</span>
              <span className="text-xs text-zuennokk-gray">Jobs Completed</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Phone Simulator */}
        <div className="lg:col-span-5 flex justify-center relative">
          {/* Decorative Glowing Rings behind simulator */}
          <div className="absolute inset-0 bg-zuennokk-blue/5 rounded-full filter blur-xl scale-75 animate-pulse-subtle pointer-events-none"></div>

          {/* App Container */}
          <div className="w-[320px] h-[600px] rounded-[40px] bg-zuennokk-darker border-[6px] border-zuennokk-navy/80 shadow-2xl relative overflow-hidden flex flex-col justify-between">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zuennokk-navy/80 rounded-b-2xl z-20 flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-black/60 mr-2"></span>
              <span className="w-8 h-1 rounded-full bg-black/40"></span>
            </div>

            {/* Screen Content */}
            <div className="flex-1 flex flex-col pt-8 px-4 pb-4 overflow-y-auto">
              {/* App Header */}
              <div className="flex justify-between items-center mb-6 pt-2">
                <span className="font-space font-bold text-sm tracking-tight text-white">
                  Build<span className="text-zuennokk-blue">Connect</span>
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-zuennokk-mint animate-pulse"></span>
              </div>

              {/* Toggle Selection */}
              <div className="mb-4">
                <h3 className="text-xs font-semibold text-zuennokk-gray uppercase tracking-wider mb-2">Available Postings</h3>
                <div className="flex flex-col gap-2">
                  {jobsData.map((job, idx) => (
                    <button
                      key={job.id}
                      onClick={() => handleJobSelect(idx)}
                      className={`text-left p-3 rounded-xl border transition-all duration-200 ${
                        activeJobIndex === idx 
                          ? 'bg-zuennokk-navy border-zuennokk-blue shadow-lg shadow-zuennokk-blue/5' 
                          : 'bg-zuennokk-navy/30 border-white/5 hover:bg-zuennokk-navy/50'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-white line-clamp-1">{job.title}</span>
                        <span className="text-[10px] font-bold text-zuennokk-blue">{job.rate}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] text-zuennokk-gray">
                        <span className="flex items-center gap-1"><MapPin className="w-2.5 h-2.5" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {job.duration}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Matching Detail Card */}
              <div className="bg-zuennokk-navy/40 border border-white/5 rounded-2xl p-4 mt-2 flex flex-col gap-4 flex-1 justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-2">
                    <span className="text-[10px] text-zuennokk-gray uppercase font-semibold">Matched Worker</span>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-zuennokk-mint/15 text-zuennokk-mint text-[9px] font-bold">
                      <ShieldCheck className="w-3 h-3" />
                      NIN Verified
                    </span>
                  </div>
                  
                  {/* Worker Details */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-zuennokk-navy to-zuennokk-blue flex items-center justify-center font-bold text-sm text-white">
                      {activeJob.workerInitials}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{activeJob.workerName}</h4>
                      <p className="text-[10px] text-zuennokk-gray">{activeJob.workerType}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-2.5 h-2.5 text-zuennokk-amber fill-current" />
                        <span className="text-[10px] font-bold text-white">{activeJob.workerRating}</span>
                        <span className="text-[9px] text-zuennokk-gray">({activeJob.workerJobs} jobs)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Escrow Status Indicator */}
                <div className="bg-zuennokk-darker/60 rounded-xl p-3 border border-white/5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] text-zuennokk-gray flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5 text-zuennokk-blue" />
                      Escrow Deposit
                    </span>
                    <span className="text-xs font-bold text-zuennokk-mint">{activeJob.escrowAmount}</span>
                  </div>
                  <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <div className={`h-full bg-zuennokk-mint rounded-full transition-all duration-700 ${isHired ? 'w-full' : 'w-2/3'}`}></div>
                  </div>
                </div>

                {/* Hire CTA */}
                <button
                  onClick={handleHire}
                  disabled={isHiring || isHired}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
                    isHired 
                      ? 'bg-zuennokk-mint/20 text-zuennokk-mint border border-zuennokk-mint/30' 
                      : 'bg-zuennokk-blue hover:bg-zuennokk-blueHover text-white shadow-md shadow-zuennokk-blue/10'
                  }`}
                >
                  {isHiring ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Securing Escrow...
                    </>
                  ) : isHired ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" />
                      Hired! Payout Locked
                    </>
                  ) : (
                    'Hire and Fund Escrow'
                  )}
                </button>
              </div>
            </div>

            {/* Simulated Home Indicator */}
            <div className="h-6 flex items-center justify-center pb-2 bg-zuennokk-darker">
              <span className="w-24 h-1 rounded-full bg-white/10"></span>
            </div>
          </div>

          {/* Floating Indicators */}
          <div className="absolute -top-6 -right-6 bg-zuennokk-navy border border-white/10 rounded-2xl p-4 shadow-xl flex items-center gap-3 animate-float max-w-[180px]">
            <div className="w-8 h-8 rounded-full bg-zuennokk-blue/20 flex items-center justify-center text-zuennokk-blue">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] text-zuennokk-gray">Escrow Guarantee</p>
              <p className="text-xs font-bold text-white">100% Secure</p>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 bg-zuennokk-navy border border-white/10 rounded-2xl p-4 shadow-xl flex items-center gap-3 animate-float max-w-[180px]" style={{ animationDelay: '3s' }}>
            <div className="w-8 h-8 rounded-full bg-zuennokk-mint/20 flex items-center justify-center text-zuennokk-mint">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] text-zuennokk-gray">Quality Match</p>
              <p className="text-xs font-bold text-white">Guarantor Verified</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
