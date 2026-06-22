import React, { useState } from 'react';
import { Lock, Unlock, DollarSign, Calculator, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function EscrowCalculator() {
  const trades = [
    { name: 'Mason', defaultRate: 8500 },
    { name: 'Electrician', defaultRate: 12000 },
    { name: 'Plumber', defaultRate: 10000 },
    { name: 'Carpenter', defaultRate: 9000 },
    { name: 'Painter', defaultRate: 7500 }
  ];

  const [selectedTrade, setSelectedTrade] = useState('Mason');
  const [dailyRate, setDailyRate] = useState(8500);
  const [duration, setDuration] = useState(5);
  const [numWorkers, setNumWorkers] = useState(1);
  const [isLocked, setIsLocked] = useState(false);

  const handleTradeSelect = (trade) => {
    setSelectedTrade(trade.name);
    setDailyRate(trade.defaultRate);
    setIsLocked(false);
  };

  // Calculations
  const grossWorkerPayment = dailyRate * duration * numWorkers;
  const platformFeeRate = 0.07; // 7% fee
  const platformFee = Math.round(grossWorkerPayment * platformFeeRate);
  const totalEscrowDeposit = grossWorkerPayment + platformFee;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(val).replace('NGN', '₦');
  };

  return (
    <section id="calculator" className="py-24 px-6 bg-zuennokk-dark relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="px-4 py-1.5 rounded-full bg-zuennokk-blue/10 border border-zuennokk-blue/20 text-xs font-semibold text-zuennokk-blue tracking-wider uppercase inline-block mb-3">
            Secure Payments
          </span>
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-white mb-4">
            BuildConnect Escrow Calculator
          </h2>
          <p className="text-zuennokk-gray text-base leading-relaxed">
            See exactly how payments are secured. Enter your project details to estimate the worker payouts, service fees, and total escrow deposit required.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Inputs Panel (Left) */}
          <div className="lg:col-span-7 bg-zuennokk-navy/20 border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col gap-8">
            
            {/* Select Trade */}
            <div>
              <label className="text-xs font-semibold text-zuennokk-gray uppercase tracking-wider block mb-3">
                Select Work Type
              </label>
              <div className="flex flex-wrap gap-2">
                {trades.map((trade) => (
                  <button
                    key={trade.name}
                    onClick={() => handleTradeSelect(trade)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all border ${
                      selectedTrade === trade.name
                        ? 'bg-zuennokk-blue border-zuennokk-blue text-white'
                        : 'bg-zuennokk-navy/40 border-white/5 text-zuennokk-gray hover:border-white/10 hover:text-white'
                    }`}
                  >
                    {trade.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders Container */}
            <div className="flex flex-col gap-6">
              
              {/* Daily Rate Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-zuennokk-gray uppercase tracking-wider">
                    Daily Wage Rate
                  </span>
                  <span className="font-space font-bold text-white text-sm">
                    {formatCurrency(dailyRate)}/day
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="25000"
                  step="500"
                  value={dailyRate}
                  onChange={(e) => {
                    setDailyRate(Number(e.target.value));
                    setIsLocked(false);
                  }}
                  className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-zuennokk-blue"
                />
                <div className="flex justify-between text-[10px] text-white/40 mt-1">
                  <span>₦5,000</span>
                  <span>₦25,000</span>
                </div>
              </div>

              {/* Duration Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-zuennokk-gray uppercase tracking-wider">
                    Project Duration
                  </span>
                  <span className="font-space font-bold text-white text-sm">
                    {duration} {duration === 1 ? 'day' : 'days'}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={duration}
                  onChange={(e) => {
                    setDuration(Number(e.target.value));
                    setIsLocked(false);
                  }}
                  className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-zuennokk-blue"
                />
                <div className="flex justify-between text-[10px] text-white/40 mt-1">
                  <span>1 day</span>
                  <span>30 days</span>
                </div>
              </div>

              {/* Workers count slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-zuennokk-gray uppercase tracking-wider">
                    Number of Workers
                  </span>
                  <span className="font-space font-bold text-white text-sm">
                    {numWorkers} {numWorkers === 1 ? 'worker' : 'workers'}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={numWorkers}
                  onChange={(e) => {
                    setNumWorkers(Number(e.target.value));
                    setIsLocked(false);
                  }}
                  className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-zuennokk-blue"
                />
                <div className="flex justify-between text-[10px] text-white/40 mt-1">
                  <span>1 worker</span>
                  <span>10 workers</span>
                </div>
              </div>

            </div>

          </div>

          {/* Outputs Panel (Right) */}
          <div className="lg:col-span-5 bg-zuennokk-navy/35 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            
            {/* Background design */}
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full filter blur-xl transition-colors duration-500 pointer-events-none ${
              isLocked ? 'bg-zuennokk-mint/10' : 'bg-zuennokk-blue/10'
            }`}></div>

            <div className="flex flex-col gap-6">
              
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <span className="text-xs font-semibold text-zuennokk-gray uppercase tracking-wider">
                  Escrow Invoice
                </span>
                <button
                  onClick={() => setIsLocked(!isLocked)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    isLocked ? 'bg-zuennokk-mint/10 text-zuennokk-mint' : 'bg-zuennokk-blue/10 text-zuennokk-blue'
                  }`}
                >
                  {isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                </button>
              </div>

              {/* Details List */}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between text-sm">
                  <span className="text-zuennokk-gray">Base Payout ({numWorkers}x Workers)</span>
                  <span className="font-semibold text-white">{formatCurrency(grossWorkerPayment)}</span>
                </div>
                
                <div className="flex justify-between text-sm items-center">
                  <span className="text-zuennokk-gray flex items-center gap-1.5">
                    Service Charge (7%)
                    <HelpCircle className="w-3.5 h-3.5 text-white/20 hover:text-white cursor-pointer" title="Flat 7% platform fee covering insurance, guarantees, and matching." />
                  </span>
                  <span className="font-semibold text-white">{formatCurrency(platformFee)}</span>
                </div>

                <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                  <div>
                    <span className="text-xs text-zuennokk-gray uppercase tracking-wider block">Total Escrow</span>
                    <span className="text-[10px] text-zuennokk-gray">(Employer Deposit)</span>
                  </div>
                  <span className="font-space font-bold text-2xl text-zuennokk-blue">
                    {formatCurrency(totalEscrowDeposit)}
                  </span>
                </div>
              </div>

              {/* Guarantees Box */}
              <div className="p-4 rounded-2xl bg-zuennokk-darker/60 border border-white/5 flex gap-3">
                <ShieldCheck className="w-5 h-5 text-zuennokk-mint shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white mb-0.5">Fund Escrow Guarantee</h4>
                  <p className="text-[10px] text-zuennokk-gray leading-relaxed">
                    Once deposited, funds are safely held in trust. They are only paid out to workers upon confirmation of milestone success. Disputes are mediated by Zuennokk support.
                  </p>
                </div>
              </div>

            </div>

            {/* Interactive Lock CTA */}
            <button
              onClick={() => setIsLocked(!isLocked)}
              className={`w-full py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 mt-8 ${
                isLocked
                  ? 'bg-zuennokk-mint/20 text-zuennokk-mint border border-zuennokk-mint/30 shadow-lg shadow-zuennokk-mint/5'
                  : 'bg-zuennokk-blue hover:bg-zuennokk-blueHover text-white shadow-lg shadow-zuennokk-blue/10 hover:-translate-y-0.5'
              }`}
            >
              {isLocked ? (
                <>
                  <Lock className="w-4 h-4" />
                  Funds Locked in Escrow
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4" />
                  Confirm and Fund Project
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
