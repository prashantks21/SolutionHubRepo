import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ServiceCategoryIcon } from '../components/Icons';
import { AssociatedWithStrip } from '../components/PartnerLogos';
import type { ServiceCategory } from '../types/site';

interface ServicesPageProps {
  services: ServiceCategory[];
  onEnquireService: (serviceTitle: string) => void;
}

export function ServicesPage({ services, onEnquireService }: ServicesPageProps) {
  return (
    <div>
      <section className="bg-[#0B1F4B] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
            Our Services
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Complete Engineering &amp; NOC Solutions Under One Roof
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#F26A1B]" />
          <p className="mt-4 max-w-2xl text-base text-slate-200">
            End-to-end clearances, field surveys, civil design, retail outlet construction, and
            departmental liaisoning across five specialized service categories.
          </p>

          {/* Anchor navigation strip */}
          <div className="mt-8 flex flex-wrap gap-2">
            {services.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-[#F26A1B] hover:bg-[#F26A1B]"
              >
                {cat.code}. {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {services.map((category) => (
            <article
              key={category.id}
              id={category.id}
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-center">
                <div className="flex items-start gap-4">
                  <ServiceCategoryIcon icon={category.icon} />
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#F26A1B] uppercase">
                      Category {category.code}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0B1F4B]">
                      {category.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                      {category.summary}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onEnquireService(category.title)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F26A1B] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#D9570D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F4B]"
                >
                  <span>Enquire about this service</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start justify-between gap-3 rounded-lg border border-slate-200/80 bg-[#F5F7FA] px-4 py-3 text-sm text-[#0B1F4B]"
                  >
                    <span className="flex items-start gap-2.5 font-medium">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A1B]" />
                      <span>{item}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onEnquireService(`${category.title} — ${item}`)}
                      className="shrink-0 text-xs font-semibold text-[#F26A1B] hover:underline"
                      aria-label={`Enquire about ${item}`}
                    >
                      Enquire
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <AssociatedWithStrip variant="surface" heading="Associated With" />
    </div>
  );
}
