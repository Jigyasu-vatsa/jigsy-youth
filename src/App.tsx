import React, { useState, useEffect } from 'react';
import { 
  Cloud, Database, Settings, Wrench, Briefcase, Gavel, 
  ArrowRight, Sparkles, CheckCircle2, ShieldCheck, GraduationCap 
} from 'lucide-react';
import { Language } from './types';
import { TRANSLATIONS } from './utils/translations';
import { resolveRouteFromLocation, getPathForView } from './utils/portalHelpers';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { YouthInternshipPortal } from './components/YouthInternshipPortal';
import { SectorsView } from './components/SectorsView';
import { CareersView } from './components/CareersView';
import { AboutView } from './components/AboutView';
import { ContactAndVerification } from './components/ContactAndVerification';
import { AdminDesk } from './components/AdminDesk';
import { LegalModals } from './components/LegalModals';
import { FirstVisitModal } from './components/FirstVisitModal';
import { Footer } from './components/Footer';
import { FeeWaiverShowcase } from './components/FeeWaiverShowcase';

export default function App() {
  // Navigation State (supports internship.jigsy.in subdomain and /internships path)
  const initialRoute = resolveRouteFromLocation(
    typeof window !== 'undefined' ? window.location.pathname : '/',
    typeof window !== 'undefined' ? window.location.hash : '',
    typeof window !== 'undefined' ? window.location.search : '',
    typeof window !== 'undefined' ? window.location.hostname : ''
  );
  const [currentView, setCurrentView] = useState<string>(initialRoute.view);
  const [selectedSectorSlug, setSelectedSectorSlug] = useState<string>(initialRoute.sectorSlug || 'tech');

  useEffect(() => {
    const syncFromUrl = () => {
      const next = resolveRouteFromLocation(
        window.location.pathname,
        window.location.hash,
        window.location.search,
        window.location.hostname
      );
      setCurrentView(next.view);
      if (next.sectorSlug) setSelectedSectorSlug(next.sectorSlug);
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // Trilingual Language State
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('jigsy_language') as Language;
      return stored && ['en', 'hi', 'mai'].includes(stored) ? stored : 'en';
    } catch {
      return 'en';
    }
  });

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('jigsy_language', lang);
    } catch (e) {
      console.error(e);
    }
  };

  // Dark / Light Theme State
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('jigsy_theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      root.setAttribute('data-bs-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      root.setAttribute('data-bs-theme', 'light');
    }
    try {
      localStorage.setItem('jigsy_theme', isDark ? 'dark' : 'light');
    } catch (e) {
      console.error(e);
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  // First Visit Onboarding Modal State
  const [isFirstVisitModalOpen, setIsFirstVisitModalOpen] = useState<boolean>(() => {
    try {
      return !localStorage.getItem('jigsy_visited');
    } catch {
      return false;
    }
  });

  const handleCloseFirstVisitModal = () => {
    setIsFirstVisitModalOpen(false);
    try {
      localStorage.setItem('jigsy_visited', 'true');
    } catch (e) {
      console.error(e);
    }
  };

  // Admin Desk State
  const [isAdminDeskOpen, setIsAdminDeskOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Legal Modals State
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<'privacy' | 'terms'>('privacy');

  const handleOpenLegal = (tab: 'privacy' | 'terms') => {
    setLegalModalTab(tab);
    setIsLegalModalOpen(true);
  };

  // Navigation Handler (updates both React view and clean browser URL path)
  const handleNavigate = (view: string, sectorSlug?: string) => {
    setCurrentView(view);
    if (sectorSlug) setSelectedSectorSlug(sectorSlug);
    try {
      const nextPath = getPathForView(view, sectorSlug, window.location.hostname);
      if (window.location.pathname !== nextPath || window.location.search || window.location.hash) {
        window.history.pushState({ view, sectorSlug }, '', nextPath);
      }
    } catch (e) {
      console.warn('History update skipped:', e);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      
      {/* 1. Global Sticky Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        language={language}
        onLanguageChange={handleLanguageChange}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenAdminLogin={() => setIsAdminDeskOpen(true)}
        isAdminLoggedIn={isAdminLoggedIn}
      />

      {/* 2. Main Content Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <Hero language={language} onNavigate={handleNavigate} />

            {/* Featured Services Bento Strip (Matching Original Website) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
                  <span>{t.servicesBento.sectionBadge}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold brand-font">
                  {t.servicesBento.sectionTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  {t.servicesBento.sectionSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Tech Service 1 */}
                <div 
                  onClick={() => handleNavigate('sector-detail', 'tech')}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all cursor-pointer border-t-4 border-t-blue-600 group"
                >
                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition-colors">
                    {t.servicesBento.saas.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {t.servicesBento.saas.desc}
                  </p>
                  <div className="pt-4 flex items-center text-xs font-bold text-blue-600">
                    <span>{t.servicesBento.saas.cta}</span>
                  </div>
                </div>

                {/* Tech Service 2 */}
                <div 
                  onClick={() => handleNavigate('sector-detail', 'tech')}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all cursor-pointer border-t-4 border-t-emerald-600 group"
                >
                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 transition-colors">
                    {t.servicesBento.database.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {t.servicesBento.database.desc}
                  </p>
                  <div className="pt-4 flex items-center text-xs font-bold text-emerald-600">
                    <span>{t.servicesBento.database.cta}</span>
                  </div>
                </div>

                {/* Youth Development Service */}
                <div 
                  onClick={() => handleNavigate('youth-portal')}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all cursor-pointer border-t-4 border-t-amber-500 group relative"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-amber-600 transition-colors">
                      {t.servicesBento.internship.title}
                    </h3>
                    <span className="text-[10px] bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded">
                      {t.servicesBento.internship.feeTag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {t.servicesBento.internship.desc}
                  </p>
                  <div className="pt-4 flex items-center text-xs font-bold text-amber-600">
                    <span>{t.servicesBento.internship.cta}</span>
                  </div>
                </div>

                {/* R&D Service */}
                <div 
                  onClick={() => handleNavigate('sector-detail', 'rd')}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all cursor-pointer border-t-4 border-t-cyan-600 group"
                >
                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-cyan-600 transition-colors">
                    {t.servicesBento.rd.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {t.servicesBento.rd.desc}
                  </p>
                  <div className="pt-4 flex items-center text-xs font-bold text-cyan-600">
                    <span>{t.servicesBento.rd.cta}</span>
                  </div>
                </div>

                {/* DigiTech Service */}
                <div 
                  onClick={() => handleNavigate('sector-detail', 'digitech')}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all cursor-pointer border-t-4 border-t-purple-600 group"
                >
                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-purple-600 transition-colors">
                    {t.servicesBento.publishing.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {t.servicesBento.publishing.desc}
                  </p>
                  <div className="pt-4 flex items-center text-xs font-bold text-purple-600">
                    <span>{t.servicesBento.publishing.cta}</span>
                  </div>
                </div>

                {/* Consult Service */}
                <div 
                  onClick={() => handleNavigate('sector-detail', 'consult')}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all cursor-pointer border-t-4 border-t-rose-600 group"
                >
                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-rose-600 transition-colors">
                    {t.servicesBento.advisory.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {t.servicesBento.advisory.desc}
                  </p>
                  <div className="pt-4 flex items-center text-xs font-bold text-rose-600">
                    <span>{t.servicesBento.advisory.cta}</span>
                  </div>
                </div>

              </div>
            </section>

            {/* 100% Course Fee Waiver Showcase Section */}
            <FeeWaiverShowcase
              language={language}
              onApply={() => handleNavigate('youth-portal')}
            />

            {/* JIGSY Youth Teaser Strip */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl text-center md:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold uppercase">
                    <GraduationCap className="w-4 h-4" /> {t.youthBanner.badge}
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold brand-font">
                    {t.youthBanner.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {t.youthBanner.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('youth-portal')}
                  className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-sm shadow-lg hover:shadow-xl transition-all shrink-0 flex items-center gap-2 cursor-pointer"
                >
                  <span>{t.youthBanner.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* Testimonials & Quick Contact */}
            <ContactAndVerification language={language} />
          </div>
        )}

        {/* Sectors Overview & Detail View */}
        {(currentView === 'sectors' || currentView === 'sector-detail') && (
          <SectorsView
            language={language}
            selectedSectorSlug={selectedSectorSlug}
            onNavigate={handleNavigate}
          />
        )}

        {/* JIGSY Youth Dedicated Recruitment Portal */}
        {currentView === 'youth-portal' && (
          <YouthInternshipPortal
            language={language}
            onOpenLegalModal={handleOpenLegal}
          />
        )}

        {/* Careers & General Job Board */}
        {currentView === 'careers' && (
          <CareersView
            language={language}
            onNavigateToYouth={() => handleNavigate('youth-portal')}
          />
        )}

        {/* About Company & Directors View */}
        {(currentView === 'about' || currentView === 'how-to-join') && (
          <AboutView
            language={language}
            onNavigateToYouth={() => handleNavigate('youth-portal')}
          />
        )}

        {/* Contact & Employee Verification View */}
        {(currentView === 'contact' || currentView === 'verification') && (
          <ContactAndVerification language={language} />
        )}
      </main>

      {/* 3. Global Footer */}
      <Footer
        language={language}
        onNavigate={handleNavigate}
        onOpenLegal={handleOpenLegal}
        onOpenAdminLogin={() => setIsAdminDeskOpen(true)}
      />

      {/* 4. Admin Management Desk Modal */}
      <AdminDesk
        isOpen={isAdminDeskOpen}
        onClose={() => setIsAdminDeskOpen(false)}
        isAdminLoggedIn={isAdminLoggedIn}
        onAdminLoginStateChange={setIsAdminLoggedIn}
      />

      {/* 5. Legal Terms & Privacy Modal */}
      <LegalModals
        isOpen={isLegalModalOpen}
        activeTab={legalModalTab}
        onClose={() => setIsLegalModalOpen(false)}
        onAcceptAll={() => {
          try {
            localStorage.setItem('jigsy_policy_accepted', 'true');
          } catch (e) {
            console.error(e);
          }
        }}
      />

      {/* 6. First-Visit Welcome & Preference Modal */}
      <FirstVisitModal
        isOpen={isFirstVisitModalOpen}
        onClose={handleCloseFirstVisitModal}
        language={language}
        onLanguageChange={handleLanguageChange}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

    </div>
  );
}
