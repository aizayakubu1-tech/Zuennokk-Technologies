import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import BuildConnectShowcase from './components/BuildConnectShowcase';
import EscrowCalculator from './components/EscrowCalculator';
import PlaybookTimeline from './components/PlaybookTimeline';
import TrustAndTestimonials from './components/TrustAndTestimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#0B1528] text-white min-h-screen selection:bg-zuennokk-blue selection:text-white font-sans antialiased">
      {/* Navigation */}
      <Navbar />

      {/* Hero / Showcase */}
      <Hero />

      {/* The 4 Pillars */}
      <Pillars />

      {/* BuildConnect Deep Dive */}
      <BuildConnectShowcase />

      {/* Escrow Estimator Widget */}
      <EscrowCalculator />

      {/* Playbook Roadmap Tracker */}
      <PlaybookTimeline />

      {/* Trust & Testimonial Panels */}
      <TrustAndTestimonials />

      {/* Footer */}
      <Footer />
    </div>
  );
}
