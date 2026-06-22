import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Layout, Radio, GraduationCap, Server } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Vision', href: '#pillars' },
    { name: 'BuildConnect', href: '#buildconnect' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Playbook', href: '#playbook' },
    { name: 'Estimator', href: '#calculator' },
    { name: 'Trust', href: '#trust' }
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-zuennokk-darker/90 backdrop-blur-md border-b border-white/5 py-4' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-zuennokk-blue to-zuennokk-electric flex items-center justify-center shadow-lg shadow-zuennokk-blue/20">
              <Server className="w-5 h-5 text-white" />
            </div>
            <span className="font-space font-bold text-xl tracking-tight text-white">
              Zuennokk<span className="text-zuennokk-blue">.</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-zuennokk-gray hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#buildconnect" 
              className="px-5 py-2.5 rounded-xl bg-zuennokk-blue hover:bg-zuennokk-blueHover text-white text-sm font-semibold transition-all duration-200 shadow-md shadow-zuennokk-blue/10 hover:shadow-lg hover:shadow-zuennokk-blue/20 hover:-translate-y-0.5"
            >
              Get BuildConnect
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-zuennokk-gray hover:text-white transition-colors p-1"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-40 bg-zuennokk-darker transition-all duration-300 md:hidden flex flex-col justify-between p-6 pt-24 ${
        isMobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
      }`}>
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-space font-medium text-zuennokk-gray hover:text-white border-b border-white/5 pb-4 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
        
        <div className="flex flex-col gap-4 mb-8">
          <a 
            href="#buildconnect"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full py-4 rounded-xl bg-zuennokk-blue hover:bg-zuennokk-blueHover text-center text-white font-semibold transition-all shadow-lg shadow-zuennokk-blue/10"
          >
            Get BuildConnect
          </a>
          <p className="text-center text-xs text-zuennokk-gray">
            Zuennokk Technologies Ltd. Lagos, Nigeria
          </p>
        </div>
      </div>
    </>
  );
}
