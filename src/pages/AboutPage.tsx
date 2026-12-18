import { ArrowRight, Building, CheckCircle2 } from 'lucide-react';
import { AssociatedWithStrip } from '../components/PartnerLogos';
import { ABOUT_PARAGRAPHS, COLLABORATORS, CONTACT_INFO } from '../data/defaultContent';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const ABOUT_IMAGE_PATH = '/src/assets/images/about_civil_engineering_1797577525810.jpg';

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <section className="bg-[#0B1F4B] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
            {CONTACT_INFO.tagline}
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            About Solution Hub Consulting
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#F26A1B]" />
          <p className="mt-4 max-w-2xl text-base text-slate-200">
            {CONTACT_INFO.visionLine}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="space-y-5 text-base leading-relaxed text-slate-700 lg:col-span-7">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#F26A1B]" />
                  <p>{paragraph}</p>
                </div>
              ))}

              <div className="pt-4">
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F26A1B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D9570D]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-[#0B1F4B] to-[#1E3A8A]">
                <img
                  src={ABOUT_IMAGE_PATH}
                  alt="Civil engineers and land surveyors reviewing highway alignment drawings beside a concrete overpass"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Design engineers, planning engineers, quantity surveyors, and NOC documentation
                specialists supporting highway and retail outlet infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#F26A1B] uppercase">
              Execution Partners
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0B1F4B] sm:text-3xl">
              Collaborated With
            </h2>
            <div className="mt-3 h-1 w-14 bg-[#F26A1B]" />
            <p className="mt-3 text-sm text-slate-600">
              Reputed infrastructure and EPC organisations we have collaborated with and delivered
              engineering and technical support services to:
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COLLABORATORS.map((partner) => (
              <div
                key={partner.name}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] text-white">
                  <Building className="h-5 w-5 text-[#F26A1B]" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                    {partner.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {partner.shortCode} · {partner.sector}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AssociatedWithStrip variant="surface" heading="Associated With" />
    </div>
  );
}
