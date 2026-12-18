import { ArrowLeft } from 'lucide-react';
import { CONTACT_INFO } from '../data/defaultContent';

interface LegalPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: LegalPageProps) {
  return (
    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">Legal</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0B1F4B]">
          Privacy Policy
        </h1>
        <div className="mt-3 h-1 w-14 bg-[#F26A1B]" />

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <p>
            {CONTACT_INFO.companyName} respects the privacy of visitors, oil marketing companies,
            highway authorities, contractors, and prospective clients using {CONTACT_INFO.domain}.
          </p>
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F4B]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an enquiry form, we collect your name, organisation, phone number,
              email address, project location, selected service, message, and any optional site
              drawing or document (PDF, DWG, or JPG) you choose to upload.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F4B]">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              Submitted information is used solely to review your engineering, survey, construction,
              or NOC requirement and respond via {CONTACT_INFO.email} or {CONTACT_INFO.phoneDisplay}.
              We do not sell or rent contact details to third parties.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F4B]">
              3. Cookies &amp; Analytics
            </h2>
            <p className="mt-2">
              Essential browser storage may remember your cookie notice preference. Optional
              analytics help us understand overall traffic across service pages.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F4B]">
              4. Contact for Privacy Queries
            </h2>
            <p className="mt-2">
              Questions regarding data handling may be directed to{' '}
              <a href={CONTACT_INFO.emailHref} className="font-semibold text-[#F26A1B] underline">
                {CONTACT_INFO.email}
              </a>{' '}
              or by post to {CONTACT_INFO.address}.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-[#0B1F4B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E6B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
      </div>
    </section>
  );
}

export function TermsPage({ onNavigate }: LegalPageProps) {
  return (
    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">Legal</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0B1F4B]">
          Terms of Service
        </h1>
        <div className="mt-3 h-1 w-14 bg-[#F26A1B]" />

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <p>
            By accessing this website, you agree to the following terms governing the informational
            content and enquiry services provided by {CONTACT_INFO.companyName}.
          </p>
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F4B]">
              1. Engineering &amp; Consultancy Scope
            </h2>
            <p className="mt-2">
              All project engagements—including NHAI/PWD/DM NOC applications, topographical surveys,
              geo-technical investigations, DPR preparation, and retail outlet construction—are
              governed by formal written work orders, specifications, and statutory approvals.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F4B]">
              2. Intellectual Property &amp; Third-Party Marks
            </h2>
            <p className="mt-2">
              All Solution Hub Consulting logos and original materials belong to{' '}
              {CONTACT_INFO.companyName}. Associated authority and oil marketing company marks shown
              on this site remain the trademarks of their respective organisations and denote past
              or ongoing project associations.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F4B]">
              3. Jurisdiction
            </h2>
            <p className="mt-2">
              These terms are governed by the laws of India, with jurisdiction in Bhopal, Madhya
              Pradesh.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-[#0B1F4B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E6B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
      </div>
    </section>
  );
}

export function NotFoundPage({ onNavigate }: LegalPageProps) {
  return (
    <section className="bg-[#F5F7FA] py-24">
      <div className="mx-auto max-w-xl px-4 text-center">
        <p className="font-display text-5xl font-extrabold text-[#F26A1B] tabular-nums">404</p>
        <h1 className="mt-3 font-display text-2xl font-extrabold text-[#0B1F4B] sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The page you requested could not be found. Return to the home page or explore our
          engineering and NOC services.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="rounded-lg bg-[#0B1F4B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E6B]"
          >
            Go to Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="rounded-lg bg-[#F26A1B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#D9570D]"
          >
            View Services
          </button>
        </div>
      </div>
    </section>
  );
}
