import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Send, CheckCircle2, 
  ShieldCheck, AlertCircle, Star, MessageSquare 
} from 'lucide-react';
import { Language, Review, EmployeeRecord } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { COMPANY_DETAILS, SECTORS, INITIAL_REVIEWS, INITIAL_EMPLOYEES } from '../data/companyData';
import { CaptchaBox } from './CaptchaBox';
import { validateCaptcha } from '../utils/captcha';

interface ContactAndVerificationProps {
  language: Language;
}

export const ContactAndVerification: React.FC<ContactAndVerificationProps> = ({
  language,
}) => {
  const t = TRANSLATIONS[language];

  // 1. Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sectorId, setSectorId] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [contactCaptcha, setContactCaptcha] = useState('');
  const [expectedContactCaptcha, setExpectedContactCaptcha] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState('');

  // 2. Employee Verification State
  const [verifyEmail, setVerifyEmail] = useState('');
  const [employeeIdInput, setEmployeeIdInput] = useState('');
  const [verifyCaptcha, setVerifyCaptcha] = useState('');
  const [expectedVerifyCaptcha, setExpectedVerifyCaptcha] = useState('');
  const [verificationResult, setVerificationResult] = useState<EmployeeRecord | null>(null);
  const [verificationSearched, setVerificationSearched] = useState(false);
  const [verifyError, setVerifyError] = useState('');

  // 3. Review Submission State
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewCaptcha, setReviewCaptcha] = useState('');
  const [expectedReviewCaptcha, setExpectedReviewCaptcha] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState('');

  // Handle Contact Submit
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');

    if (!validateCaptcha(contactCaptcha, expectedContactCaptcha)) {
      setContactError('Invalid CAPTCHA code. Please verify security characters.');
      return;
    }

    // Auto-dispatch to jigsy25@gmail.com via FormSubmit
    try {
      fetch('https://formsubmit.co/ajax/jigsy25@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `[contact] Corporate Inquiry - ${subject || 'General Inquiry'}`,
          form_tag: 'contact',
          sender_name: name,
          sender_email: email,
          sender_phone: phone || 'Not Provided',
          division_sector: sectorId || 'General Corporate',
          subject_title: subject,
          inquiry_message: message,
          submitted_at: new Date().toLocaleString(),
        }),
      }).catch((err) => console.warn('Contact FormSubmit notice:', err));
    } catch (err) {
      console.warn('Silent contact alert dispatch:', err);
    }

    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setName('');
      setEmail('');
      setPhone('');
      setSectorId('');
      setSubject('');
      setMessage('');
      setContactCaptcha('');
    }, 4000);
  };

  // Handle Employee Verification Submit
  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyError('');
    setVerificationSearched(false);

    if (!validateCaptcha(verifyCaptcha, expectedVerifyCaptcha)) {
      setVerifyError('Invalid CAPTCHA code. Please enter the characters in the yellow box.');
      return;
    }

    const trimmedId = employeeIdInput.trim().toUpperCase();
    const match = INITIAL_EMPLOYEES.find(
      (emp) => emp.employeeId.toUpperCase() === trimmedId
    );

    setVerificationResult(match || null);
    setVerificationSearched(true);
  };

  // Handle Review Submit
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError('');

    if (!validateCaptcha(reviewCaptcha, expectedReviewCaptcha)) {
      setReviewError('Invalid CAPTCHA code. Please re-enter the code.');
      return;
    }

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      name: reviewName.trim(),
      role: 'Verified Portal User',
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: 'Just now',
    };

    // Auto-dispatch feedback to jigsy25@gmail.com via FormSubmit
    try {
      fetch('https://formsubmit.co/ajax/jigsy25@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `[feedback] JIGSY Portal Review - ${reviewName}`,
          form_tag: 'feedback',
          reviewer_name: reviewName,
          rating_stars: `${reviewRating} / 5 Stars`,
          feedback_comment: reviewComment,
          submitted_at: new Date().toLocaleString(),
        }),
      }).catch((err) => console.warn('Feedback FormSubmit notice:', err));
    } catch (err) {
      console.warn('Silent feedback alert dispatch:', err);
    }

    setReviews([newRev, ...reviews]);
    setReviewSuccess(true);
    setTimeout(() => {
      setReviewSuccess(false);
      setReviewName('');
      setReviewComment('');
      setReviewCaptcha('');
    }, 3000);
  };

  return (
    <div className="py-8 md:py-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* ========================================================================= */}
        {/* 1. EMPLOYEE & CREDENTIALS VERIFICATION MODULE                             */}
        {/* ========================================================================= */}
        <section id="verification" className="p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> Official Verification Portal
              </div>
              <h2 className="text-xl sm:text-2xl font-bold brand-font text-slate-900 dark:text-slate-100 mt-1">
                {t.verification.title}
              </h2>
              <p className="text-xs text-slate-500">
                {t.verification.subtitle}
              </p>
            </div>
            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800 rounded-full font-bold text-xs uppercase tracking-wider self-start md:self-auto">
              Available Soon / Under Scheduled Maintenance
            </span>
          </div>

          {/* Maintenance Notice Callout */}
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Live Database Synchronization:</strong> The real-time credential verification repository is currently undergoing scheduled synchronization with the central corporate registry. For urgent employee or credential background verification requests, please submit your query below or email directly to <strong className="text-blue-600 dark:text-blue-400">jigsy25@gmail.com</strong>.
            </div>
          </div>

          <form onSubmit={handleVerifySubmit} className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">
                  {t.verification.emailLabel} <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={verifyEmail}
                  onChange={(e) => setVerifyEmail(e.target.value)}
                  placeholder="your.email@domain.com"
                  className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">
                  {t.verification.empIdLabel} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={employeeIdInput}
                  onChange={(e) => setEmployeeIdInput(e.target.value)}
                  placeholder="e.g. JIGSY-EMP-001"
                  className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-mono uppercase"
                />
              </div>
            </div>

            {/* Universal CAPTCHA */}
            <CaptchaBox
              value={verifyCaptcha}
              onChange={setVerifyCaptcha}
              expectedCodeRef={setExpectedVerifyCaptcha}
            />
            {verifyError && <p className="text-xs text-red-600 font-semibold">{verifyError}</p>}

            <button
              type="submit"
              className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{t.verification.verifyBtn}</span>
            </button>
          </form>

          {/* Verification Result Output */}
          {verificationSearched && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
              {verificationResult ? (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    Verified Official JIGSY Personnel
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-800 dark:text-slate-200">
                    <div><strong>Employee Name:</strong> {verificationResult.fullName}</div>
                    <div><strong>Unique ID:</strong> <span className="font-mono font-bold">{verificationResult.employeeId}</span></div>
                    <div><strong>Designation:</strong> {verificationResult.designation}</div>
                    <div><strong>Department:</strong> {verificationResult.department}</div>
                    <div><strong>Status:</strong> <span className="text-emerald-600 font-bold">{verificationResult.status}</span></div>
                    <div><strong>Active Official Email:</strong> {verificationResult.officialEmail}</div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>No active employee record found matching ID "{employeeIdInput}". Please contact HR at {COMPANY_DETAILS.officialEmail}.</span>
                </div>
              )}
            </div>
          )}
        </section>

        {/* ========================================================================= */}
        {/* 2. REVIEWS & TESTIMONIALS SLIDER                                          */}
        {/* ========================================================================= */}
        <section className="space-y-6">
          <div className="text-center space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
              <span>{t.testimonials.badge}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold brand-font">
              {t.testimonials.title}
            </h2>
            <p className="text-xs text-slate-500">
              {t.testimonials.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  "{rev.comment}"
                </p>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <div className="font-bold text-slate-900 dark:text-slate-100">{rev.name}</div>
                  <div className="text-[11px] text-slate-500">{rev.role} · {rev.date}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Share Your Experience Form (CAPTCHA Protected) */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 max-w-2xl mx-auto">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-600" />
              {t.testimonials.leaveReviewTitle}
            </h3>

            {reviewSuccess ? (
              <div className="p-3 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-lg flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Thank you! Your testimonial has been posted.
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">{t.testimonials.nameLabel} *</label>
                    <input
                      type="text"
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="e.g. Subhash Jha"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">{t.testimonials.ratingLabel} *</label>
                    <div className="flex items-center gap-2 py-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="focus:outline-none cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 ${star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                          />
                        </button>
                      ))}
                      <span className="font-bold text-slate-600 dark:text-slate-400 ml-1">
                        {reviewRating}/5 Stars
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">{t.testimonials.commentLabel} *</label>
                  <textarea
                    required
                    rows={2}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Tell us about your experience..."
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>

                {/* Universal CAPTCHA */}
                <CaptchaBox
                  value={reviewCaptcha}
                  onChange={setReviewCaptcha}
                  expectedCodeRef={setExpectedReviewCaptcha}
                />
                {reviewError && <p className="text-red-600 font-semibold">{reviewError}</p>}

                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl shadow cursor-pointer transition-colors"
                >
                  {t.testimonials.submitReview}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. GENERAL CONTACT US SECTION (CAPTCHA PROTECTED)                         */}
        {/* ========================================================================= */}
        <section id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 p-6 md:p-8 rounded-3xl bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white space-y-6 shadow-xl">
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                {t.contactSection.badge}
              </span>
              <h2 className="text-2xl font-bold brand-font">
                {t.contactSection.title}
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t.contactSection.desc}
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">{t.contactSection.officeLabel}</div>
                  <div className="text-slate-300">{COMPANY_DETAILS.registeredOffice}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">{t.contactSection.emailLabel}</div>
                  <div className="text-slate-300 font-mono">{COMPANY_DETAILS.officialEmail}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">{t.contactSection.phoneLabel}</div>
                  <div className="text-slate-300 font-mono">{COMPANY_DETAILS.officialPhone}</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-blue-800/80 text-[11px] text-slate-300 font-mono space-y-1">
              <div>CIN: {COMPANY_DETAILS.cin}</div>
              <div>DPIIT: {COMPANY_DETAILS.dpiit}</div>
              <div>GSTIN: {COMPANY_DETAILS.gstin}</div>
              <div>MSME: {COMPANY_DETAILS.msme}</div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div>
              <h3 className="text-xl font-bold brand-font">
                {t.contactSection.writeUsTitle}
              </h3>
              <p className="text-xs text-slate-500">
                {t.contactSection.writeUsSubtitle}
              </p>
            </div>

            {contactSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                {t.contactSection.successMsg}
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">{t.contactSection.nameLabel}</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Jigyasu Vatsa"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">{t.contactSection.emailLabelInput}</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@domain.com"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">{t.contactSection.sectorLabel}</label>
                    <select
                      required
                      value={sectorId}
                      onChange={(e) => setSectorId(e.target.value)}
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    >
                      <option value="">{t.contactSection.selectSectorPlaceholder}</option>
                      {SECTORS.map((s) => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                      <option value="general">{t.contactSection.generalOption}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit number"
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">{t.contactSection.subjectLabel}</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Subject of your message"
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">{t.contactSection.messageLabel}</label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Your detailed message..."
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>

                {/* Universal CAPTCHA */}
                <CaptchaBox
                  value={contactCaptcha}
                  onChange={setContactCaptcha}
                  expectedCodeRef={setExpectedContactCaptcha}
                />
                {contactError && <p className="text-red-600 font-semibold">{contactError}</p>}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl shadow cursor-pointer transition-colors"
                >
                  {t.contactSection.sendBtn}
                </button>
              </form>
            )}
          </div>

        </section>

      </div>
    </div>
  );
};

