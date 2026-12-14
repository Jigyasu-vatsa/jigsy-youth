import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Volume2, VolumeX, Play, BookOpen } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { COMPANY_DETAILS } from '../data/companyData';

interface HeroProps {
  language: Language;
  onNavigate: (view: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ language, onNavigate }) => {
  const t = TRANSLATIONS[language];

  // Ribbon text cycle
  const ribbonTexts = [
    '✨ Celebrating JIGSY INDIA Corporate Portal Launch! We are actively delivering services worldwide! ✨',
    '🎓 JIGSY Youth Internship 2025–26 Open: 100% Course Fee Waived | Secure Your Seat Today!',
    'ॐ जिज्ञासु ईक्षण ग्रंथि समृद्धि युक्ति · JIGYASU INTEGRATED GLOBAL SERVICES with YOU ॐ',
  ];
  const [ribbonIndex, setRibbonIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRibbonIndex((prev) => (prev + 1) % ribbonTexts.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [ribbonTexts.length]);

  // Slideshow state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const slides = [
    {
      title: 'Mastering DSA Without Fear',
      subtitle: 'Authored Book on Amazon by Jigyasu Vatsa (ISBN-13: 979-8181718425)',
      tag: 'JIGSY R&D & Publishing',
      image: '/assets/aistudio/image_35628884.png',
      caption: 'Foundational R&D & Global ISBN Publishing',
    },
    {
      title: 'Global Youth Empowerment',
      subtitle: 'Multi-disciplinary industrial learning for BA, B.Sc, B.Com, BBA & B.Tech students.',
      tag: 'JIGSY Youth',
      image: '/assets/aistudio/image_2ede27f5.png',
      caption: 'Mentorship & Apprenticeships',
    },
    {
      title: 'Future of Tech & SaaS',
      subtitle: 'Delivering production-grade bespoke enterprise web applications & high-load APIs.',
      tag: 'JIGSY Tech',
      image: '/assets/aistudio/image_252646dc.png',
      caption: 'Enterprise SaaS & Cloud Infrastructure',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative overflow-hidden pt-3 pb-8 md:pt-4 md:pb-12 bg-gradient-to-b from-blue-50/50 via-white to-slate-50 dark:from-slate-900/60 dark:via-slate-950 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Festive Animated Ribbon Section */}
        <div className="w-full bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white rounded-xl py-2 px-4 shadow-md text-center border border-blue-500/30">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-semibold tracking-wide min-h-[24px]">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="transition-all duration-300 font-medium">
              {ribbonTexts[ribbonIndex]}
            </span>
          </div>
        </div>

        {/* 2-Column Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold border border-blue-200 dark:border-blue-800/60">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Integrated Multi-Sector Enterprise · CIN: {COMPANY_DETAILS.cin}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-[1.15] brand-font">
              {t.hero.titleLine1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-amber-600 dark:from-blue-400 dark:via-indigo-300 dark:to-amber-400">
                {t.hero.titleLine2}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero.subtitle}
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('youth-portal')}
                className="w-full sm:w-auto px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('sectors')}
                className="w-full sm:w-auto px-6 py-3.5 text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-xl shadow-sm transition-all cursor-pointer"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>

            {/* Credibility Metric Strips: Limited Seats & Professional Stats */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800/80">
              <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
                <div className="text-base sm:text-lg md:text-xl font-extrabold text-blue-700 dark:text-blue-400 font-mono">
                  {t.hero.stat1Val}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight mt-0.5">
                  {t.hero.stat1Label}
                </div>
              </div>

              <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
                <div className="text-base sm:text-lg md:text-xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                  {t.hero.stat2Val}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight mt-0.5">
                  {t.hero.stat2Label}
                </div>
              </div>

              <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
                <div className="text-base sm:text-lg md:text-xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">
                  {t.hero.stat3Val}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight mt-0.5">
                  {t.hero.stat3Label}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Showcase Carousel & Book Image Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl relative group">
              
              {/* Media Container */}
              <div className="relative aspect-[4/3] w-full bg-slate-950 overflow-hidden">
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  className="w-full h-full object-contain bg-slate-900 transition-opacity duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent pointer-events-none" />
                
                {/* Sector Badge */}
                <div className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
                  {slides[currentSlide].tag}
                </div>

                {/* Sound Button */}
                <button
                  type="button"
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute bottom-3 right-3 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition-colors z-10"
                  title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>

                {/* Slide Caption Overlay */}
                <div className="absolute bottom-3 left-3 right-12 text-white">
                  <h3 className="font-bold text-sm md:text-base leading-tight">
                    {slides[currentSlide].title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                    {slides[currentSlide].subtitle}
                  </p>
                </div>
              </div>

              {/* Slide Navigation Dots */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/80 flex items-center justify-between border-t border-slate-200 dark:border-slate-800 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  JIGSY Ecosystem Highlight
                </span>
                <div className="flex gap-1.5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 rounded-full transition-all ${
                        currentSlide === idx ? 'w-6 bg-blue-600' : 'w-2 bg-slate-300 dark:bg-slate-600'
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
