import React, { useState } from 'react';
import { 
  MapPin, Mail, Phone, ChevronRight, 
  Linkedin, Facebook, ShieldCheck, MessageCircle
} from 'lucide-react';
import { Language } from '../types';
import { COMPANY_DETAILS } from '../data/companyData';

interface FooterProps {
  language: Language;
  onNavigate: (view: string, sectorSlug?: string) => void;
  onOpenLegal: (tab: 'privacy' | 'terms') => void;
  onOpenAdminLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenLegal,
  onOpenAdminLogin,
}) => {
  // Visitor Counter
  const [visitorCount] = useState<number>(() => {
    try {
      const stored = localStorage.getItem('jigsy_visitor_count');
      const count = stored ? parseInt(stored, 10) + 1 : 12480;
      localStorage.setItem('jigsy_visitor_count', count.toString());
      return count;
    } catch {
      return 12480;
    }
  });

  return (
    <footer className="bg-[#14181f] text-slate-300 pt-10 pb-6 border-t border-slate-800 text-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* 4-Column Upper Footer Grid matching image_f8a96c7a.png */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-slate-800/80">
          
          {/* Column 1: JIGSY INDIA Brand & Contact Info */}
          <div className="space-y-3">
            <h4 className="text-base font-extrabold text-white tracking-wider brand-font">
              {COMPANY_DETAILS.shortName}
            </h4>
            <div className="space-y-2 text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.registeredOffice}</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.officialEmail}`} className="hover:text-white transition-colors">
                  {COMPANY_DETAILS.officialEmail}
                </a>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{COMPANY_DETAILS.officialPhone}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Our Sectors */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs">
              Our Sectors
            </h5>
            <ul className="space-y-1.5 text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sectors')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                  <span>All Offerings</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sector-detail', 'tech')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                  <span>Tech Solutions</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('youth-portal')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                  <span>Youth Development</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sector-detail', 'consult')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                  <span>Digital & Legal Consult</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Help & Legal */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs">
              Help & Legal
            </h5>
            <ul className="space-y-1.5 text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                  <span>About Us</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                  <span>Contact Us</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                  <span>Terms of Service</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Icons, Visitors & Admin Desk */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_DETAILS.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded bg-white text-slate-900 hover:bg-blue-600 hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4 fill-current" />
              </a>
              <a
                href={COMPANY_DETAILS.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded bg-white text-slate-900 hover:bg-blue-700 hover:text-white transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
            </div>

            <div className="text-xs text-slate-400">
              Total Visitors: <strong className="text-white font-mono">{visitorCount.toLocaleString('en-IN')}</strong>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-blue-400 hover:text-blue-300 flex items-center gap-1 text-xs"
            >
              <ChevronRight className="w-3.5 h-3.5" />
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Personalized Chatting</span>
            </button>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenAdminLogin}
                className="px-2.5 py-1 rounded border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-white flex items-center gap-1.5 text-[11px] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin Desk (PIN Protected)</span>
              </button>
            </div>
          </div>

        </div>

        {/* Regulatory Disclosures Rows matching image_f8a96c7a.png */}
        <div className="space-y-2 text-center text-slate-400 font-sans text-xs">
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12">
            <span>{COMPANY_DETAILS.taglineSanskrit}</span>
            <span>DPIIT: {COMPANY_DETAILS.dpiit}</span>
            <span>GSTIN: {COMPANY_DETAILS.gstin}</span>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12 text-slate-400">
            <span>MSME: {COMPANY_DETAILS.msme}</span>
            <span>CIN: {COMPANY_DETAILS.cin}</span>
            <span>{COMPANY_DETAILS.mottoEnglish}</span>
          </div>
        </div>

        {/* Bottom Copyright matching image_f8a96c7a.png */}
        <div className="pt-4 border-t border-slate-800 text-center space-y-1 text-xs text-slate-500 font-serif">
          <div>Developed & Maintained by Mr. Jigyasu Vatsa</div>
          <div>
            © 2025 - 2026 All rights reserved. Jigyasu Integrated Global Services Private Limited
          </div>
        </div>

      </div>
    </footer>
  );
};
