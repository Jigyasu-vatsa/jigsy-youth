import React, { useState } from 'react';
import { 
  Briefcase, MapPin, Clock, DollarSign, Filter, 
  Send, PlusCircle, CheckCircle2, AlertCircle, Building2, UserCheck
} from 'lucide-react';
import { Language, Job, JobApplication, ClientJobPosting } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { INITIAL_JOBS, SECTORS } from '../data/companyData';
import { CaptchaBox } from './CaptchaBox';
import { validateCaptcha } from '../utils/captcha';

interface CareersViewProps {
  language: Language;
  onNavigateToYouth: () => void;
}

export const CareersView: React.FC<CareersViewProps> = ({
  language,
  onNavigateToYouth,
}) => {
  const t = TRANSLATIONS[language];

  // Job listings state
  const [jobs, setJobs] = useState<Job[]>(() => {
    try {
      const stored = localStorage.getItem('jigsy_jobs_list');
      return stored ? JSON.parse(stored) : INITIAL_JOBS;
    } catch {
      return INITIAL_JOBS;
    }
  });

  const [selectedSectorFilter, setSelectedSectorFilter] = useState<string>('all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');

  // Candidate Application Modal
  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [experienceYears, setExperienceYears] = useState('Fresher (0-1 Year)');
  const [coverNote, setCoverNote] = useState('');
  const [applyCaptcha, setApplyCaptcha] = useState('');
  const [expectedApplyCaptcha, setExpectedApplyCaptcha] = useState('');
  const [applySuccess, setApplySuccess] = useState(false);
  const [applyError, setApplyError] = useState('');

  // Client Post a Job Modal
  const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);
  const [postCompany, setPostCompany] = useState('');
  const [postContactPerson, setPostContactPerson] = useState('');
  const [postEmail, setPostEmail] = useState('');
  const [postPhone, setPostPhone] = useState('');
  const [postTitle, setPostTitle] = useState('');
  const [postSector, setPostSector] = useState('tech');
  const [postType, setPostType] = useState<'Full-time' | 'Part-time' | 'Internship' | 'Remote'>('Full-time');
  const [postLocation, setPostLocation] = useState('Remote');
  const [postBudget, setPostBudget] = useState('Competitive');
  const [postDesc, setPostDesc] = useState('');
  const [postCaptcha, setPostCaptcha] = useState('');
  const [expectedPostCaptcha, setExpectedPostCaptcha] = useState('');
  const [postSuccess, setPostSuccess] = useState(false);
  const [postError, setPostError] = useState('');

  // Handle Candidate Apply Submission
  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplyError('');

    if (!validateCaptcha(applyCaptcha, expectedApplyCaptcha)) {
      setApplyError('Invalid CAPTCHA code. Please verify security characters.');
      return;
    }

    if (!applyingJob) return;

    const newApplication: JobApplication = {
      id: `APP-JOB-${Date.now()}`,
      jobId: applyingJob.id,
      jobTitle: applyingJob.title,
      name: applicantName.trim(),
      email: applicantEmail.trim(),
      phone: applicantPhone.trim(),
      portfolioUrl: portfolioUrl.trim() || undefined,
      experienceYears,
      coverNote: coverNote.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const storedStr = localStorage.getItem('jigsy_job_seeker_applications');
      const list: JobApplication[] = storedStr ? JSON.parse(storedStr) : [];
      list.unshift(newApplication);
      localStorage.setItem('jigsy_job_seeker_applications', JSON.stringify(list));
    } catch (e) {
      console.error(e);
    }

    setApplySuccess(true);
    setTimeout(() => {
      setApplySuccess(false);
      setApplyingJob(null);
      setApplicantName('');
      setApplicantEmail('');
      setApplicantPhone('');
      setPortfolioUrl('');
      setCoverNote('');
      setApplyCaptcha('');
    }, 3000);
  };

  // Handle Client Job Post Submission
  const handlePostJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPostError('');

    if (!validateCaptcha(postCaptcha, expectedPostCaptcha)) {
      setPostError('Invalid CAPTCHA code. Please verify security characters.');
      return;
    }

    const newJob: Job = {
      id: `job-${Date.now()}`,
      title: postTitle.trim(),
      sectorSlug: postSector,
      sectorName: SECTORS.find((s) => s.slug === postSector)?.name || 'JIGSY Tech',
      company: postCompany.trim(),
      location: postLocation.trim(),
      type: postType,
      experience: '0–3 Years',
      salaryStipend: postBudget.trim(),
      description: postDesc.trim(),
      requirements: ['Proven technical or operational skills in target domain', 'Integrity and commitment to project timelines'],
      postedAt: new Date().toISOString().split('T')[0],
      isActive: true,
    };

    const updated = [newJob, ...jobs];
    setJobs(updated);
    try {
      localStorage.setItem('jigsy_jobs_list', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }

    setPostSuccess(true);
    setTimeout(() => {
      setPostSuccess(false);
      setIsPostJobModalOpen(false);
      setPostCompany('');
      setPostContactPerson('');
      setPostEmail('');
      setPostPhone('');
      setPostTitle('');
      setPostDesc('');
      setPostCaptcha('');
    }, 2500);
  };

  // Filtered jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesSector = selectedSectorFilter === 'all' || job.sectorSlug === selectedSectorFilter;
    const matchesType = selectedTypeFilter === 'all' || job.type === selectedTypeFilter;
    return matchesSector && matchesType;
  });

  return (
    <section className="py-8 md:py-12 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
              <Briefcase className="w-3.5 h-3.5" /> JIGSY RECRUITMENT & CAREER BOARD
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold brand-font">
              {t.careers.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {t.careers.subtitle} Looking for student developer apprenticeships?{' '}
              <button
                type="button"
                onClick={onNavigateToYouth}
                className="text-blue-600 dark:text-blue-400 font-bold underline"
              >
                Visit JIGSY Youth Portal →
              </button>
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1">
            <button
              type="button"
              disabled
              title="Post a Requirement / Hire Talent is temporarily disabled as static host has no persistent database yet."
              className="px-4 py-2.5 bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 font-bold text-xs rounded-xl shadow-none cursor-not-allowed flex items-center gap-2 self-start md:self-auto border border-slate-300 dark:border-slate-700 select-none opacity-80"
            >
              <PlusCircle className="w-4 h-4 opacity-50" />
              <span>{t.careers.postJobBtn}</span>
              <span className="text-[9.5px] px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 font-bold border border-amber-300 dark:border-amber-800">
                Disabled (DB Required)
              </span>
            </button>
            <span className="text-[10px] text-slate-500">
              Database setup pending · In-browser cache mode
            </span>
          </div>
        </div>

        {/* Official Vacancy Notice: No Current Direct Openings */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center max-w-3xl mx-auto space-y-5 shadow-sm">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto">
            <Briefcase className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800 uppercase tracking-wider">
              Recruitment Update
            </span>
            <h3 className="text-xl sm:text-2xl font-bold brand-font text-slate-900 dark:text-slate-100">
              No Current Direct Openings
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
              Campus hiring and JIGSY Youth cohort reviews are underway. Regularly checkout our official careers &amp; jobs portal on <strong>jigsy.in</strong> or follow our LinkedIn for upcoming vacancies.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={onNavigateToYouth}
              className="w-full sm:w-auto px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2"
            >
              <span>🎓 Explore JIGSY Youth Internships</span>
            </button>
            <a
              href="https://linkedin.com/company/jigsy"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-2.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <span>Follow on LinkedIn →</span>
            </a>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
            Enterprise talent requisition &amp; "Hire Talent" posting is temporarily disabled while cloud database integration is completed. For immediate corporate hiring collaboration, write to <strong>jigsy25@gmail.com</strong>.
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 1. CANDIDATE JOB APPLICATION MODAL (CAPTCHA PROTECTED)                    */}
      {/* ========================================================================= */}
      {applyingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4 text-xs text-slate-900 dark:text-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <span className="text-[10px] text-blue-600 font-bold uppercase">{applyingJob.sectorName}</span>
                <h3 className="font-bold text-base brand-font">Apply for: {applyingJob.title}</h3>
              </div>
              <button type="button" onClick={() => setApplyingJob(null)} className="font-bold text-slate-400 text-lg">✕</button>
            </div>

            {applySuccess ? (
              <div className="p-4 rounded-xl bg-emerald-100 text-emerald-800 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-sm">Application Submitted Successfully!</h4>
                <p className="text-xs">
                  Your profile has been forwarded to the {applyingJob.sectorName} recruiting desk.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-3">
                <div>
                  <label className="block font-semibold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="e.g. Priyesh Kumar"
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="10-digit number"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Resume Link or Portfolio URL *</label>
                  <input
                    type="url"
                    required
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://drive.google.com/... or LinkedIn"
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Brief Pitch / Cover Note</label>
                  <textarea
                    rows={2}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder="Tell us why you are a great fit for this role..."
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>

                {/* Universal CAPTCHA */}
                <CaptchaBox
                  value={applyCaptcha}
                  onChange={setApplyCaptcha}
                  expectedCodeRef={setExpectedApplyCaptcha}
                />
                {applyError && <p className="text-red-600 font-semibold">{applyError}</p>}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl shadow"
                >
                  Submit Job Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. EMPLOYER "POST A JOB" MODAL (CAPTCHA PROTECTED)                        */}
      {/* ========================================================================= */}
      {isPostJobModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4 text-xs text-slate-900 dark:text-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base brand-font">Post a Job / Hiring Requirement</h3>
              <button type="button" onClick={() => setIsPostJobModalOpen(false)} className="font-bold text-slate-400 text-lg">✕</button>
            </div>

            {postSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-100 text-emerald-800 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-sm">Job Opportunity Published!</h4>
                <p className="text-xs">
                  Your listing is now active on the JIGSY Career Board for qualified candidates.
                </p>
              </div>
            ) : (
              <form onSubmit={handlePostJobSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold mb-1">Company / Entity Name *</label>
                    <input
                      type="text"
                      required
                      value={postCompany}
                      onChange={(e) => setPostCompany(e.target.value)}
                      placeholder="e.g. Mithila Tech Solutions"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Contact Person *</label>
                    <input
                      type="text"
                      required
                      value={postContactPerson}
                      onChange={(e) => setPostContactPerson(e.target.value)}
                      placeholder="e.g. HR Manager"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold mb-1">Contact Email *</label>
                    <input
                      type="email"
                      required
                      value={postEmail}
                      onChange={(e) => setPostEmail(e.target.value)}
                      placeholder="hr@company.com"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Contact Phone *</label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={postPhone}
                      onChange={(e) => setPostPhone(e.target.value)}
                      placeholder="10-digit Phone"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Job Title *</label>
                  <input
                    type="text"
                    required
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                    placeholder="e.g. Frontend Developer or Legal Intern"
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block font-semibold mb-1">Sector *</label>
                    <select
                      value={postSector}
                      onChange={(e) => setPostSector(e.target.value)}
                      className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    >
                      {SECTORS.map((s) => (
                        <option key={s.id} value={s.slug}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Work Type *</label>
                    <select
                      value={postType}
                      onChange={(e) => setPostType(e.target.value as any)}
                      className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Internship">Internship</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Remote">Remote</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Stipend/Salary</label>
                    <input
                      type="text"
                      value={postBudget}
                      onChange={(e) => setPostBudget(e.target.value)}
                      placeholder="₹25k/mo"
                      className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Job Description & Responsibilities *</label>
                  <textarea
                    required
                    rows={3}
                    value={postDesc}
                    onChange={(e) => setPostDesc(e.target.value)}
                    placeholder="Detail the project scope, required skills, and candidate profile..."
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>

                {/* Universal CAPTCHA */}
                <CaptchaBox
                  value={postCaptcha}
                  onChange={setPostCaptcha}
                  expectedCodeRef={setExpectedPostCaptcha}
                />
                {postError && <p className="text-red-600 font-semibold">{postError}</p>}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-bold rounded-xl shadow"
                >
                  Publish Opening to Career Board
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </section>
  );
};
