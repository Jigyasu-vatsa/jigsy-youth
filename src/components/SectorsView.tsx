import React, { useState } from 'react';
import { 
  Code, Users, Cpu, Tv, Scale, GraduationCap, 
  ArrowRight, CheckCircle2, ChevronRight, Layers, 
  ExternalLink, Sparkles, Phone, MessageSquare
} from 'lucide-react';
import { Language, Sector } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { SECTORS } from '../data/companyData';
import { CaptchaBox } from './CaptchaBox';
import { validateCaptcha } from '../utils/captcha';

interface SectorsViewProps {
  language: Language;
  selectedSectorSlug?: string;
  onNavigate: (view: string, sectorSlug?: string) => void;
}

export const SectorsView: React.FC<SectorsViewProps> = ({
  language,
  selectedSectorSlug,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const [activeSlug, setActiveSlug] = useState<string>(selectedSectorSlug || 'tech');
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // Sector Contact Form with CAPTCHA
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [expectedCaptcha, setExpectedCaptcha] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [captchaError, setCaptchaError] = useState('');

  const currentSector: Sector = SECTORS.find((s) => s.slug === activeSlug) || SECTORS[0];

  const getSectorIcon = (name: string) => {
    switch (name) {
      case 'Code': return <Code className="w-5 h-5 text-emerald-500" />;
      case 'Users': return <Users className="w-5 h-5 text-blue-500" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-cyan-500" />;
      case 'Tv': return <Tv className="w-5 h-5 text-purple-500" />;
      case 'Scale': return <Scale className="w-5 h-5 text-amber-500" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-rose-500" />;
      default: return <Layers className="w-5 h-5 text-blue-500" />;
    }
  };

  const handleSectorContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCaptchaError('');

    if (!validateCaptcha(captchaInput, expectedCaptcha)) {
      setCaptchaError('Incorrect CAPTCHA verification code. Please retry.');
      return;
    }

    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactName('');
      setContactEmail('');
      setContactPhone('');
      setContactMessage('');
      setCaptchaInput('');
    }, 4000);
  };

  return (
    <div className="py-8 md:py-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
            <Layers className="w-4 h-4 text-blue-600" />
            SPECIALIZED CORPORATE ECOSYSTEM
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight brand-font">
            The JIGSY INDIA Corporate Ecosystem
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Explore our 6 distinct operating divisions spanning foundational research, digital media publishing, business consultancy, IT engineering, and youth development.
          </p>
        </div>

        {/* Sector Tabs Navigation */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {SECTORS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSlug(sec.slug)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all ${
                activeSlug === sec.slug
                  ? 'bg-blue-700 text-white shadow-md ring-2 ring-blue-500'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              {getSectorIcon(sec.iconName)}
              <span>{sec.name}</span>
            </button>
          ))}
        </div>

        {/* Active Sector Spotlight Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-6 sm:p-8 space-y-8">
          
          {/* Header of Active Sector */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-400">
                  {currentSector.code}
                </span>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${currentSector.colorScheme.badge}`}>
                  Active Operational Division
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold brand-font text-slate-900 dark:text-slate-100">
                {currentSector.name}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400">
                {currentSector.motto[language] || currentSector.motto.en}
              </p>
            </div>

            {currentSector.slug === 'youth' && (
              <button
                type="button"
                onClick={() => onNavigate('youth-portal')}
                className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow flex items-center gap-1.5 self-start md:self-center"
              >
                <span>Apply / Secure Your Seat</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Description & Core Operations Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-slate-500">
                Division Profile & Mandate
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                {currentSector.fullDescription[language] || currentSector.fullDescription.en}
              </p>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Primary Division Deliverables
                </span>
                <span className="text-xs font-bold text-blue-800 dark:text-blue-300">
                  {currentSector.deliverables[language] || currentSector.deliverables.en}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-slate-500">
                Core Operations & Capabilities
              </h4>
              <ul className="space-y-2.5">
                {(currentSector.coreOperations[language] || currentSector.coreOperations.en).map((op, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{op}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Services Cards */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h4 className="font-bold text-base brand-font">
              Services Offered under {currentSector.name}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentSector.services.map((srv, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2 hover:border-blue-500 transition-colors"
                >
                  <h5 className="font-bold text-xs text-slate-900 dark:text-slate-100">
                    {srv.title[language] || srv.title.en}
                  </h5>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {srv.description[language] || srv.description.en}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Works & Case Studies */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h4 className="font-bold text-base brand-font">
              Featured Solutions & Case Studies
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentSector.featuredProjects.map((proj, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-xs text-blue-700 dark:text-blue-400">
                      {proj.title[language] || proj.title.en}
                    </h5>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                      {proj.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {proj.shortDescription[language] || proj.shortDescription.en}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(proj.details[language] || proj.details.en).map((det: string, i: number) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-slate-600 dark:text-slate-300">
                        • {det}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sector Contact & Engagement Form (Universal CAPTCHA Protected) */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800/80 border border-blue-200 dark:border-slate-700 space-y-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              <div>
                <h4 className="font-bold text-sm">
                  Consult with {currentSector.name} Specialists
                </h4>
                <p className="text-xs text-slate-500">
                  Submit an inquiry regarding custom software, publishing, legal registrations, or corporate engagement.
                </p>
              </div>
            </div>

            {contactSent ? (
              <div className="p-4 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Thank you! Your message has been routed to {currentSector.name} team. We will respond within 24 hours.
              </div>
            ) : (
              <form onSubmit={handleSectorContactSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Anand Jha"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="10-digit Phone"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border rounded-lg"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block font-semibold mb-1">Requirement / Inquiry Details *</label>
                  <textarea
                    required
                    rows={2}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder={`Tell us about your project or service requirement for ${currentSector.name}...`}
                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border rounded-lg"
                  />
                </div>

                {/* Universal CAPTCHA Box */}
                <CaptchaBox
                  value={captchaInput}
                  onChange={setCaptchaInput}
                  expectedCodeRef={setExpectedCaptcha}
                />
                {captchaError && (
                  <p className="text-xs text-red-600 font-semibold">{captchaError}</p>
                )}

                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
                >
                  Send Inquiry to {currentSector.name}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
