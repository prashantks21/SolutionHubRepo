import { ArrowRight } from 'lucide-react';
import { WhyChooseIcon } from '../components/Icons';
import { AssociatedWithStrip, PartnerMark } from '../components/PartnerLogos';
import { CONTACT_INFO, WHY_CHOOSE_ITEMS } from '../data/defaultContent';

interface WhyChooseUsPageProps {
  onNavigate: (path: string) => void;
}

export function WhyChooseUsPage({ onNavigate }: WhyChooseUsPageProps) {
  const pillars = [
    {
      step: '01. Design',
      detail:
        'Feasibility assessments, contour mapping, geotechnical investigations, and civil/structural highway and building drawings aligned with NHAI and PWD norms.',
    },
    {
      step: '02. Engineer',
      detail:
        'Detailed cost estimation, scheduling, DPR preparation, and compliant NOC dossier assembly covering District Magistrate, forest diversion, and utility crossings.',
    },
    {
      step: '03. Deliver',
      detail:
        'Proactive liaisoning with authorities, labour and turnkey retail outlet construction, and disciplined quality execution through to handover.',
    },
  ];

  return (
    <div>
      <section className="bg-[#0B1F4B] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
            Why Choose Us
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {CONTACT_INFO.visionLine}
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#F26A1B]" />
          <p className="mt-4 max-w-2xl text-base text-slate-200">
            {CONTACT_INFO.closingSubline}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F5F7FA] p-7"
              >
                <div>
                  {item.hasHmelAccent ? (
                    <div className="flex h-14 items-center">
                      <PartnerMark id="hmel" size="lg" />
                    </div>
                  ) : (
                    <WhyChooseIcon icon={item.icon} />
                  )}
                  <h2 className="mt-6 font-display text-xl font-bold text-[#0B1F4B]">
                    {item.title}
                  </h2>
                  <div className="mt-2 h-0.5 w-10 bg-[#F26A1B]" />
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-slate-200 bg-[#0B1F4B] p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
                  Methodology
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                  {CONTACT_INFO.tagline}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F26A1B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#D9570D]"
              >
                <span>Request Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {pillars.map((pillar) => (
                <div key={pillar.step} className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-display text-lg font-bold text-white">{pillar.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AssociatedWithStrip variant="surface" heading="Associated With" />
    </div>
  );
}
