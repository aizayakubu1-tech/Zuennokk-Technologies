import React from 'react';
import { Star, ShieldCheck, Mail, ArrowRight, Quote } from 'lucide-react';

export default function TrustAndTestimonials() {
  const testimonials = [
    {
      quote: "I used to waste days sourcing reliable artisans for our Lekki projects. BuildConnect handles background checks and guarantor verification, and escrow locks payments until completion. It has completely transformed our workflow.",
      author: "Fatima Okafor",
      role: "Property Developer, VI",
      initials: "FO",
      rating: 5
    },
    {
      quote: "No more running after site engineers to get paid. With BuildConnect, my daily wage is funded in escrow before I even touch a brick. I've completed 14 verified jobs and my rating is 4.9 stars.",
      author: "Adebola O.",
      role: "Verified Mason, Lekki",
      initials: "AO",
      rating: 5
    },
    {
      quote: "The matching algorithm is incredibly accurate. I posted a need for three commercial electricians, and matched with qualified professionals within two hours. Payout flow was smooth and transparent.",
      author: "Emeka K.",
      role: "Project Manager, Ikoyi",
      initials: "EK",
      rating: 5
    }
  ];

  return (
    <section id="trust" className="bg-zuennokk-dark py-24 relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-zuennokk-blue/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="px-4 py-1.5 rounded-full bg-zuennokk-blue/10 border border-zuennokk-blue/20 text-xs font-semibold text-zuennokk-blue tracking-wider uppercase inline-block mb-3">
            Testimonials
          </span>
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-white mb-4">
            Trusted by Builders & Technicians
          </h2>
          <p className="text-zuennokk-gray text-base leading-relaxed">
            Real feedback from property developers, contractors, and verified skilled workers utilizing the BuildConnect network in Lagos.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="bg-zuennokk-navy/20 border border-white/5 rounded-3xl p-8 flex flex-col justify-between hover:border-white/10 hover:bg-zuennokk-navy/30 transition-all duration-350 shadow-lg"
            >
              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-zuennokk-amber fill-current" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-zuennokk-blue/20 mb-4" />
                
                <p className="text-zuennokk-gray text-sm leading-relaxed mb-8 italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-zuennokk-navy to-zuennokk-blue flex items-center justify-center font-bold text-xs text-white">
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.author}</h4>
                  <p className="text-xs text-zuennokk-gray">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Big Call to Action Card */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-zuennokk-navy to-zuennokk-dark border border-white/10 p-8 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto shadow-2xl">
          {/* Subtle overlay elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-zuennokk-blue/10 rounded-full filter blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-zuennokk-mint/5 rounded-full filter blur-2xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col gap-6 items-center">
            <h3 className="font-space font-bold text-2xl sm:text-3xl lg:text-4xl text-white max-w-2xl leading-tight">
              Ready to Transform How You Build?
            </h3>
            
            <p className="text-zuennokk-gray text-sm sm:text-base max-w-lg leading-relaxed">
              Join 5,000+ verified workers and 200+ employers already securing payments and matches across Nigeria.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
              <a 
                href="#buildconnect"
                className="px-8 py-4 rounded-xl bg-zuennokk-blue hover:bg-zuennokk-blueHover text-white font-semibold transition-all shadow-lg shadow-zuennokk-blue/10 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                Download BuildConnect
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="mailto:partner@zuennokk.com"
                className="px-8 py-4 rounded-xl bg-zuennokk-navy hover:bg-zuennokk-navy/80 border border-white/5 text-white font-semibold transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-zuennokk-blue" />
                Partner With Us
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-zuennokk-gray mt-6 bg-black/25 px-4 py-2 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-zuennokk-mint" />
              <span>Full compliance with NDPA 2023 privacy regulations.</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
