import React, { useState, useEffect } from 'react';
import { 
  Sun, Moon, Globe, ChevronDown, Menu, X, 
  GraduationCap, Briefcase, Phone, Info, LayoutGrid, CheckCircle
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { COMPANY_DETAILS, SECTORS } from '../data/companyData';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, sectorSlug?: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenAdminLogin: () => void;
  isAdminLoggedIn: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  language,
  onLanguageChange,
  isDark,
  onToggleTheme,
  onOpenAdminLogin,
  isAdminLoggedIn,
}) => {
  const t = TRANSLATIONS[language];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSectorsOpen, setIsSectorsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  
  // Rotating tagline text
  const [taglineIndex, setTaglineIndex] = useState(0);
  const taglineOptions = [
    COMPANY_DETAILS.taglineSanskrit,
    COMPANY_DETAILS.mottoEnglish,
    language === 'mai' ? 'जिज्ञासु एकीकृत वैश्विक सेवा अहाँक संग' : 'जिज्ञासु ईक्षण ग्रंथि समृद्धि युक्ति',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglineOptions.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [taglineOptions.length]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm no-print">
      {/* 1. Animated Marquee Ticker */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white text-xs py-1.5 px-4 overflow-hidden border-b border-blue-800/40">
        <div className="flex items-center">
          <span className="bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase px-2 py-0.5 rounded mr-3 shrink-0 tracking-wider">
            ANNOUNCEMENT
          </span>
          <div className="overflow-hidden whitespace-nowrap w-full">
            <div className="animate-marquee inline-block font-medium text-slate-200">
              {t.marqueeAnnouncement} &nbsp; • &nbsp; CIN: {COMPANY_DETAILS.cin} &nbsp; • &nbsp; DPIIT: {COMPANY_DETAILS.dpiit} &nbsp; • &nbsp; 
              MSME: {COMPANY_DETAILS.msme} &nbsp; • &nbsp; Official Support: {COMPANY_DETAILS.officialEmail} &nbsp; • &nbsp;
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Corporate Header Brand Banner */}
      {/* Header ONLY contains: Company Logo on Left, Company Name & Motto in Center, Make In India Symbol on Right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Left: JIGSY Emblem Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-3 cursor-pointer select-none group shrink-0"
          >
            <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-amber-400 p-0.5 bg-white shadow-md group-hover:scale-105 transition-transform">
              <img
                src={COMPANY_DETAILS.logoUrl}
                alt="JIGSY Official Seal"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Center: Full Official Legal Name & Rotating Tagline */}
          <div className="text-center flex-1 px-2">
            <h1 
              onClick={() => onNavigate('home')}
              className="text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-red-600 dark:text-amber-400 tracking-wide uppercase leading-snug cursor-pointer hover:opacity-90 transition-opacity"
              style={{ fontFamily: 'Outfit, serif' }}
            >
              {COMPANY_DETAILS.name}
            </h1>
            <div className="text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-300 min-h-[18px] transition-all duration-500 mt-0.5">
              <span className="italic font-serif">{taglineOptions[taglineIndex]}</span>
            </div>
          </div>

          {/* Right: Make In India Emblem Only */}
          <div className="shrink-0 flex items-center">
            <img
              src={COMPANY_DETAILS.makeInIndiaUrl}
              alt="Make in India"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>
        </div>
      </div>

      {/* 3. Primary Navigation Bar */}
      {/* Nav has JIGSY INDIA on left, multilanguage & theme toggle on left, navigation links on right */}
      <nav className="bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-11">
            
            {/* Left of Nav: Brand Title + Language Selector + Theme Toggle */}
            <div className="flex items-center gap-3">
              <span 
                onClick={() => onNavigate('home')}
                className="font-black text-white text-base md:text-lg tracking-wider brand-font cursor-pointer hover:text-amber-400 transition-colors select-none"
              >
                {COMPANY_DETAILS.shortName}
              </span>

              {/* Language Switcher */}
              <div className="relative group">
                <button
                  type="button"
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700 cursor-pointer"
                  title="Select Language / भाषा चुनें"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                  <span className="uppercase text-[11px]">{language}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                <div className={`absolute left-0 mt-1 w-32 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-1 transition-all z-50 ${
                  isLangOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'
                }`}>
                  <button
                    type="button"
                    onClick={() => {
                      onLanguageChange('en');
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-slate-800 flex items-center justify-between cursor-pointer ${
                      language === 'en' ? 'font-bold text-amber-400' : 'text-slate-200'
                    }`}
                  >
                    English {language === 'en' && <CheckCircle className="w-3 h-3" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onLanguageChange('hi');
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-slate-800 flex items-center justify-between cursor-pointer ${
                      language === 'hi' ? 'font-bold text-amber-400' : 'text-slate-200'
                    }`}
                  >
                    हिंदी {language === 'hi' && <CheckCircle className="w-3 h-3" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onLanguageChange('mai');
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-slate-800 flex items-center justify-between cursor-pointer ${
                      language === 'mai' ? 'font-bold text-amber-400' : 'text-slate-200'
                    }`}
                  >
                    मैथिली {language === 'mai' && <CheckCircle className="w-3 h-3" />}
                  </button>
                </div>
              </div>

              {/* Dark / Light Mode Switch */}
              <button
                type="button"
                onClick={onToggleTheme}
                className="flex items-center gap-1.5 px-2 py-1 text-xs rounded bg-slate-800 border border-slate-700 text-amber-300 hover:bg-slate-700 transition-colors"
                title="Toggle Light/Dark Theme"
                aria-label="Toggle Theme"
              >
                {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-300" />}
                <span className="text-[11px] font-medium hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>

            {/* Right of Nav: Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 font-semibold text-xs text-slate-200">
              {/* Home */}
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  currentView === 'home'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'hover:bg-slate-800 text-slate-200 hover:text-white'
                }`}
              >
                {t.nav.home}
              </button>

              {/* Sectors Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsSectorsOpen(true)}
                onMouseLeave={() => setIsSectorsOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => onNavigate('sectors')}
                  className={`px-3 py-1.5 rounded-md flex items-center gap-1 transition-colors ${
                    currentView === 'sectors' || currentView === 'sector-detail'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'hover:bg-slate-800 text-slate-200 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{t.nav.sectors}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                {isSectorsOpen && (
                  <div className="absolute left-0 mt-0 w-64 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-2 z-50 animate-fadeIn text-slate-200">
                    <button
                      type="button"
                      onClick={() => { onNavigate('sectors'); setIsSectorsOpen(false); }}
                      className="w-full text-left px-3 py-1.5 text-xs font-bold text-amber-400 hover:bg-slate-800 border-b border-slate-800"
                    >
                      All 6 Sectors Overview →
                    </button>
                    {SECTORS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => { onNavigate('sector-detail', s.slug); setIsSectorsOpen(false); }}
                        className="w-full text-left px-3 py-1.5 text-xs hover:bg-slate-800 flex items-center justify-between text-slate-200"
                      >
                        <span className="font-medium">{s.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{s.slug}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* JIGSY Youth Portal (Featured recruitment module) */}
              <button
                type="button"
                onClick={() => onNavigate('youth-portal')}
                className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-colors relative font-bold ${
                  currentView === 'youth-portal'
                    ? 'bg-amber-500 text-slate-950 shadow-md ring-2 ring-amber-400'
                    : 'text-amber-300 bg-slate-800 hover:bg-amber-500 hover:text-slate-950'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>{t.nav.youthPortal}</span>
                <span className="bg-red-500 text-white text-[9px] px-1 py-0.2 rounded font-bold uppercase animate-pulse">
                  Apply
                </span>
              </button>

              {/* Careers & Jobs */}
              <button
                type="button"
                onClick={() => onNavigate('careers')}
                className={`px-3 py-1.5 rounded-md flex items-center gap-1 transition-colors ${
                  currentView === 'careers'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'hover:bg-slate-800 text-slate-200 hover:text-white'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>{t.nav.careers}</span>
              </button>

              {/* About Us (Direct Single Button) */}
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className={`px-3 py-1.5 rounded-md flex items-center gap-1 transition-colors ${
                  currentView === 'about'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'hover:bg-slate-800 text-slate-200 hover:text-white'
                }`}
              >
                <Info className="w-3.5 h-3.5" />
                <span>{t.nav.about}</span>
              </button>

              {/* Contact Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsContactOpen(true)}
                onMouseLeave={() => setIsContactOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={`px-3 py-1.5 rounded-md flex items-center gap-1 transition-colors ${
                    currentView === 'contact' || currentView === 'verification'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'hover:bg-slate-800 text-slate-200 hover:text-white'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.nav.contact}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                {isContactOpen && (
                  <div className="absolute right-0 mt-0 w-48 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-2 z-50 animate-fadeIn text-slate-200">
                    <button
                      type="button"
                      onClick={() => { onNavigate('contact'); setIsContactOpen(false); }}
                      className="w-full text-left px-3 py-1.5 text-xs hover:bg-slate-800"
                    >
                      {t.nav.writeToUs}
                    </button>
                    <button
                      type="button"
                      onClick={() => { onNavigate('verification'); setIsContactOpen(false); }}
                      className="w-full text-left px-3 py-1.5 text-xs hover:bg-slate-800 text-emerald-400 font-semibold"
                    >
                      {t.nav.employeeVerification}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="lg:hidden flex items-center">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-1.5 rounded-lg border border-slate-700 text-slate-200"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* 4. Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 p-4 space-y-2 animate-fadeIn text-sm text-slate-200">
          <button
            type="button"
            onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg ${currentView === 'home' ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800'}`}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => { onNavigate('youth-portal'); setIsMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold flex items-center justify-between"
          >
            <span>🎓 {t.nav.youthPortal}</span>
            <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded">Join / Apply</span>
          </button>
          <button
            type="button"
            onClick={() => { onNavigate('sectors'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg ${currentView === 'sectors' ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800'}`}
          >
            🏢 {t.nav.sectors}
          </button>
          <button
            type="button"
            onClick={() => { onNavigate('careers'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg ${currentView === 'careers' ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800'}`}
          >
            💼 {t.nav.careers}
          </button>
          <button
            type="button"
            onClick={() => { onNavigate('about'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg ${currentView === 'about' ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800'}`}
          >
            ℹ️ {t.nav.about}
          </button>
          <button
            type="button"
            onClick={() => { onNavigate('contact'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg ${currentView === 'contact' ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800'}`}
          >
            ☎️ {t.nav.contact}
          </button>
          <button
            type="button"
            onClick={() => { onNavigate('verification'); setIsMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg bg-emerald-950/60 text-emerald-300 font-semibold"
          >
            ✅ {t.nav.employeeVerification}
          </button>
          <button
            type="button"
            onClick={() => { onOpenAdminLogin(); setIsMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg bg-slate-800 text-slate-300 font-semibold flex items-center justify-between"
          >
            <span>🛡️ {t.nav.adminDesk}</span>
          </button>
        </div>
      )}
    </header>
  );
};
