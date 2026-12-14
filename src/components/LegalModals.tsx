import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

interface LegalModalsProps {
  isOpen: boolean;
  activeTab: 'privacy' | 'terms';
  onClose: () => void;
  onAcceptAll?: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({
  isOpen,
  activeTab: initialTab,
  onClose,
  onAcceptAll,
}) => {
  const [tab, setTab] = useState<'privacy' | 'terms'>(initialTab);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
    }
  }, [initialTab, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 text-slate-900 dark:text-slate-100 max-h-[90vh] overflow-y-auto">
        
        {/* Header with Tabs */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('privacy')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                tab === 'privacy'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setTab('terms')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                tab === 'terms'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Terms & Conditions
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-lg font-bold px-2"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="text-xs text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed text-justify max-h-[60vh] overflow-y-auto pr-2">
          {tab === 'privacy' ? (
            <>
              <div className="text-center pb-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Privacy Policy
                </h3>
                <p className="text-[11px] text-slate-500">
                  Effective Date: October 13, 2025 · CIN: {COMPANY_DETAILS.cin}
                </p>
              </div>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">1. Introduction and Scope</h4>
              <p>
                Jigyasu Integrated Global Services Private Limited (“JIGSY INDIA”, “we”, “us”, “our”) values your privacy. This Privacy Policy outlines how we collect, use, process, and protect your Personal Information when you use our website, applicant portals, and related services.
              </p>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">2. Information We Collect</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Identity &amp; Contact Data:</strong> Salutation, full name, Father's / Guardian's name, email address, phone/WhatsApp number, college/institute, and academic stream submitted during internship registration or job applications.</li>
                <li><strong>Professional &amp; Academic Data:</strong> Resumes, educational milestones, passing year, and portfolio or research records.</li>
                <li><strong>Transaction Data:</strong> Details of payments, Razorpay transaction references, and verification metadata for nominal administrative, credentialing, and miscellaneous fees.</li>
              </ul>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">3. Legal Basis and Processing Purposes</h4>
              <p>
                We process your data strictly to administer applications, verify applicant identity, issue verifiable credentials (offer letters and certificates), maintain internal corporate audit logs, prevent fraud, and comply with statutory frameworks. Verified application data is reviewed within 24 to 72 hours for official dispatch via registered email.
              </p>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">4. Data Sharing &amp; Security</h4>
              <p>
                We do not sell, rent, or trade your personal information. Reasonable technical controls are maintained, and financial transactions are processed through certified third-party payment gateways (Razorpay). Applicants are responsible for ensuring the accuracy of submitted information prior to payment.
              </p>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">5. Policy Updates, Governing Law &amp; Jurisdiction</h4>
              <p>
                JIGSY INDIA reserves the right to revise or update this Privacy Policy at any time at its sole discretion. This Privacy Policy is governed by the laws of the Republic of India, with exclusive jurisdiction vested in the competent courts in Darbhanga, Bihar, India.
              </p>
            </>
          ) : (
            <>
              <div className="text-center pb-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Terms and Conditions of Service
                </h3>
                <p className="text-[11px] text-slate-500">
                  Effective Date: October 3, 2025 · CIN: {COMPANY_DETAILS.cin}
                </p>
              </div>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">1. Acceptance of Terms</h4>
              <p>
                Welcome to Jigyasu Integrated Global Services Private Limited ("JIGSY INDIA"). By accessing or using our portals, training sprints, consultancy, or JIGSY Youth internship modules, you irrevocably agree to be bound by these Terms and Conditions and all Company policies.
              </p>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">2. Company Legal Credentials</h4>
              <p>
                <strong>Registered Entity:</strong> JIGYASU INTEGRATED GLOBAL SERVICES PRIVATE LIMITED<br />
                <strong>CIN:</strong> {COMPANY_DETAILS.cin} | <strong>DPIIT:</strong> {COMPANY_DETAILS.dpiit}<br />
                <strong>GSTIN:</strong> {COMPANY_DETAILS.gstin} | <strong>MSME:</strong> {COMPANY_DETAILS.msme}<br />
                <strong>Registered Office:</strong> {COMPANY_DETAILS.registeredOffice}
              </p>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">3. Internship Enrollment, Fees &amp; No Guarantees</h4>
              <p>
                In furtherance of youth skill development, JIGSY INDIA waives 100% of course tuition fees. The nominal administrative/verification fee collected (₹250 to ₹2,000 depending on selected track) covers seat verification, portal credentialing, and administrative processing, and is strictly non-refundable once an application is logged. Enrollment does <strong>not</strong> constitute an employment contract and carries <strong>no strict guarantee or promise</strong> of permanent placement, stipend, financial compensation, or fixed project outcome. Minimum attendance (such as 60% or applicable institutional norms) and satisfactory conduct are mandatory for certificate eligibility.
              </p>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">4. Research Tracks &amp; Discretionary Publication Funding</h4>
              <p>
                JIGSY INDIA provides foundational research guidance under applicable tracks, without guaranteeing acceptance or publication in any third-party journal, index, or conference (such as IEEE, Springer, Scopus, etc.). Any financial assistance or Company-sponsored funding for external paper publication is <strong>not guaranteed or automatic</strong>; only manuscripts formally reviewed and recommended by the <strong>JIGSY R&amp;D Cell</strong> under Research-Oriented tracks <em>may</em> be considered for Company-sponsored funding, strictly subject to the sole and final decision of Company Management.
              </p>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">5. Right of Unilateral Modification &amp; Company Discretion</h4>
              <p>
                All track features, curriculum topics, durations, fee structures, promotional offers, evaluation standards, and portal policies displayed on this website are subject to change. <strong>JIGSY INDIA reserves the absolute and unilateral right to modify, alter, substitute, reschedule, suspend, or withdraw any offering, feature, offer, or policy at any time solely at the Company&apos;s decision and in the Company&apos;s favor</strong>, without prior notice or liability.
              </p>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">6. Intellectual Property, Liability &amp; Jurisdiction</h4>
              <p>
                All brand logos, text, syllabi, algorithms, and publications (including "Mastering DSA Without Fear") remain the exclusive intellectual property of JIGSY INDIA. JIGSY INDIA shall not be liable for any indirect, incidental, or consequential damages. Any disputes shall be governed exclusively by Indian law under the courts of Darbhanga, Bihar, India.
              </p>
            </>
          )}
        </div>

        {/* Consent Actions */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[11px] text-slate-500">
            Clicking accept records your formal consent for this session.
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-xl text-xs"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                if (onAcceptAll) onAcceptAll();
                onClose();
              }}
              className="px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl text-xs shadow flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              I Understand & Accept All Terms
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
