import React from 'react';
import { Server, Globe, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zuennokk-darker border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16">
          {/* Brand Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <a href="#" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-zuennokk-blue to-zuennokk-electric flex items-center justify-center">
                <Server className="w-5 h-5 text-white" />
              </div>
              <span className="font-space font-bold text-xl tracking-tight text-white">
                Zuennokk<span className="text-zuennokk-blue">.</span>
              </span>
            </a>
            <p className="text-sm text-zuennokk-gray max-w-sm leading-relaxed">
              Building Africa's digital infrastructure. Starting with construction marketplace technologies, and expanding into media, vocational education, and tailored AI innovation.
            </p>
            <div className="flex items-center gap-2 text-xs text-zuennokk-gray bg-zuennokk-navy/30 border border-white/5 rounded-lg px-3 py-1.5 w-fit">
              <Shield className="w-3.5 h-3.5 text-zuennokk-mint" />
              <span>NDPA 2023 Compliant • CAC Registered</span>
            </div>
          </div>

          {/* Column 1: Products */}
          <div>
            <h4 className="font-space font-semibold text-white text-sm tracking-wider uppercase mb-6">Products</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a href="#buildconnect" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  BuildConnect Nigeria
                </a>
              </li>
              <li>
                <a href="#buildconnect" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  For Workers
                </a>
              </li>
              <li>
                <a href="#buildconnect" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  For Employers
                </a>
              </li>
              <li>
                <a href="#calculator" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  Escrow Estimator
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div>
            <h4 className="font-space font-semibold text-white text-sm tracking-wider uppercase mb-6">Company</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a href="#pillars" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  Our Pillars
                </a>
              </li>
              <li>
                <a href="#playbook" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  Launch Playbook
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  About Zuennokk
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="font-space font-semibold text-white text-sm tracking-wider uppercase mb-6">Legal</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a href="#" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  IP Protection
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-zuennokk-gray hover:text-white transition-colors duration-200">
                  Cookie Settings
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs text-zuennokk-gray text-center sm:text-left">
            &copy; 2026 Zuennokk Technologies Ltd. All rights reserved. BuildConnect is a proprietary brand of Zuennokk.
          </p>
          
          <div className="flex items-center gap-4 text-zuennokk-gray">
            <a href="#" className="w-9 h-9 rounded-lg bg-zuennokk-navy hover:bg-zuennokk-blue hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5" aria-label="Twitter">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-zuennokk-navy hover:bg-zuennokk-blue hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5" aria-label="LinkedIn">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-zuennokk-navy hover:bg-zuennokk-blue hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5" aria-label="Instagram">
              <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-zuennokk-navy hover:bg-zuennokk-blue hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5" aria-label="Facebook">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
