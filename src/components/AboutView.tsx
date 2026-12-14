import React from 'react';
import { 
  Building, CheckCircle2, Award, Users, BookOpen, 
  Calendar, ShieldCheck, HeartHandshake, ArrowRight 
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { COMPANY_DETAILS, DIRECTORS } from '../data/companyData';

interface AboutViewProps {
  language: Language;
  onNavigateToYouth: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  language,
  onNavigateToYouth,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="py-8 md:py-12 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
            <Building className="w-4 h-4 text-blue-600" />
            FOUNDATIONAL HERITAGE & VISION
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight brand-font">
            {t.about.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {COMPANY_DETAILS.name} ({COMPANY_DETAILS.shortName})
          </p>
        </div>

        {/* Corporate Identity Strip with Regulatory Numbers */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="font-mono font-bold text-slate-700 dark:text-slate-300">
            CIN: <span className="text-blue-600 dark:text-blue-400">{COMPANY_DETAILS.cin}</span>
          </div>
          <div className="italic text-emerald-600 dark:text-emerald-400 font-serif text-center">
            <strong>Motto:</strong> {COMPANY_DETAILS.mottoEnglish} | <strong>Tagline:</strong> {COMPANY_DETAILS.taglineSanskrit}
          </div>
          <div className="font-mono text-slate-500 text-center md:text-right">
            DPIIT: {COMPANY_DETAILS.dpiit} · GSTIN: {COMPANY_DETAILS.gstin}
          </div>
        </div>

        {/* Story & Mission Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5 text-justify">
            <h3 className="text-xl sm:text-2xl font-bold brand-font text-slate-900 dark:text-slate-100">
              {t.about.storyTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.about.storyContent}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              JIGSY INDIA unites technical innovation with career enablement and corporate advisory. Our presence spans 6 specialized divisions delivering bespoke web software, algorithmic discovery, digital media publishing, youth development, and statutory tax registrations.
            </p>

            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-xs text-blue-900 dark:text-blue-200 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-600" />
                Historic Foundation Landmark
              </div>
              <div>{t.about.milestoneConception}</div>
            </div>

            {/* Strategic Pillars */}
            <div className="space-y-2 pt-2">
              <h4 className="font-bold text-sm uppercase tracking-wider text-slate-500">
                Our Strategic Vision
              </h4>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Transforming industries and unlocking human potential through curiosity, wisdom, and professional excellence.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Achieving global recognition through team collaboration and rapid adaptation to technological shifts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Focusing on upcoming generations with futuristic, high-integrity engineering practices.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900 text-center p-6 space-y-4">
              <div className="w-28 h-28 mx-auto rounded-full p-1 border-2 border-amber-400 bg-white shadow-lg overflow-hidden">
                <img
                  src={COMPANY_DETAILS.logoUrl}
                  alt="JIGSY Crest Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h4 className="font-extrabold text-base brand-font text-blue-900 dark:text-blue-300">
                  {COMPANY_DETAILS.shortName}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 font-serif italic">
                  {COMPANY_DETAILS.taglineSanskrit}
                </p>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs space-y-1 text-slate-600 dark:text-slate-300">
                <div><strong>Registered:</strong> Darbhanga, Bihar, India</div>
                <div><strong>Incorporation:</strong> 2025 (Conceived Oct 3, 2010)</div>
                <div><strong>Operating Divisions:</strong> 6 Sectors Worldwide</div>
              </div>
              <button
                type="button"
                onClick={onNavigateToYouth}
                className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl text-xs shadow flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Explore Student Internships</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Board of Directors Section */}
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="text-center space-y-1">
            <h3 className="text-xl sm:text-2xl font-extrabold brand-font text-slate-900 dark:text-slate-100">
              {t.about.directorsTitle}
            </h3>
            <p className="text-xs text-slate-500">
              Executive leadership stewarding governance, technology, and strategic national development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {DIRECTORS.map((dir, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-700 shadow bg-slate-100">
                  <img
                    src={dir.imageUrl}
                    alt={dir.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold brand-font text-slate-900 dark:text-slate-100">
                    {dir.name}
                  </h4>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {dir.role[language] || dir.role.en}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed text-justify">
                    {dir.bio[language] || dir.bio.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How to Join / Explore JIGSY Guidelines */}
        <div className="p-6 md:p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-xl sm:text-2xl font-extrabold brand-font">
              How to Engage with JIGSY INDIA
            </h3>
            <p className="text-xs text-slate-500">
              Seamless onboarding roadmap for jobseekers, student interns, and commercial clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* For Jobseekers & Interns */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
                <Users className="w-4 h-4" />
                <h4>For Jobseekers & Student Interns</h4>
              </div>
              <ol className="list-decimal pl-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <li><strong>Select Your Track:</strong> Choose from our 4 subsidized internship tracks or browse open full-time positions.</li>
                <li><strong>Verified Payment & Enrollment:</strong> Complete online registration via Razorpay or direct UPI with instant receipt generation.</li>
                <li><strong>Receive Formal Acceptance:</strong> Within 24 to 72 hours, JIGSY Youth Review Team will dispatch your verified Offer & Acceptance Letter with tracking code.</li>
                <li><strong>Sprint Execution:</strong> Join live Git repositories, complete weekly assignments, and earn accredited certification.</li>
              </ol>
            </div>

            {/* For Corporate Clients */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
                <HeartHandshake className="w-4 h-4" />
                <h4>For Commercial Clients & Partners</h4>
              </div>
              <ol className="list-decimal pl-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <li><strong>Submit Service Request:</strong> Reach out via our contact portal or sector consultation form for custom software, GST, or DSC tokens.</li>
                <li><strong>Scope & Timeline Proposal:</strong> Our technical and legal directors will draft a transparent execution proposal.</li>
                <li><strong>Direct Collaboration:</strong> Engage with senior engineers and legal professionals through our real-time channels.</li>
                <li><strong>Statutory & Technical Delivery:</strong> Timely delivery backed by ISO-aligned compliance and corporate assurance.</li>
              </ol>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
