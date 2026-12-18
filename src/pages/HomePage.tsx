import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { AnimatedCounter, ServiceCategoryIcon, WhyChooseIcon } from '../components/Icons';
import { AssociatedWithStrip, PartnerMark } from '../components/PartnerLogos';
import {
  ABOUT_PARAGRAPHS,
  ASSOCIATED_ORGANISATIONS,
  COLLABORATORS,
  CONTACT_INFO,
  WHY_CHOOSE_ITEMS,
} from '../data/defaultContent';
import type { CmsContent } from '../types/site';

interface HomePageProps {
  cms: CmsContent;
  onNavigate: (path: string) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_highway_bridge_1797577523716.jpg';

export function HomePage({ cms, onNavigate }: HomePageProps) {
  const ongoingProjects = cms.projects.filter((p) => p.status === 'ongoing');
  const phase1Projects = cms.projects.filter((p) => p.phase === 'phase4-2021-2023').slice(0, 4);
  const phase2Projects = cms.projects.filter((p) => p.phase === 'phase4-2022-2024').slice(0, 4);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1F4B] text-white">
        <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 sm:py-18 lg:col-span-6 lg:py-20 lg:pr-10 lg:pl-8">
            <p className="font-display text-xs font-bold tracking-[0.22em] text-[#F26A1B] uppercase">
              {CONTACT_INFO.tagline}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.12] font-extrabold tracking-tight text-white text-balance">
              {CONTACT_INFO.heroHeadline}
            </h1>
            <div className="mt-4 h-1 w-16 bg-[#F26A1B]" />
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200">
              {CONTACT_INFO.closingSubline} Specialized engineering design, topographical
              investigation, retail outlet construction, and NHAI / PWD / DM NOC approvals across
              multiple Indian states.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/services"
                onClick={(e) => handleNav(e, '/services')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F26A1B] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#D9570D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26A1B]"
              >
                <span>Contact Us</span>
              </a>
            </div>
          </div>

          <div className="p-4 pt-0 lg:col-span-6 lg:py-8 lg:pr-8 lg:pl-0">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#0E2A66] via-[#0B1F4B] to-[#06122E] lg:min-h-[440px]">
              <img
                src={HERO_IMAGE_PATH}
                alt="Multi-lane expressway highway leading to a cable-stayed bridge, high-rise buildings, and construction tower crane"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[center_20%]"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F4B]/55 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Associated With strip integrated at base of hero */}
        <AssociatedWithStrip variant="hero" heading="Associated With" />
      </section>

      {/* 2. Contact Bar */}
      <section aria-label="Direct Contact Details" className="border-b border-slate-200 bg-[#F5F7FA]">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] text-white">
              <Phone className="h-4 w-4 text-[#F26A1B]" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Call / WhatsApp
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-display text-sm font-bold text-[#0B1F4B] tabular-nums hover:text-[#F26A1B]"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F26A1B] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] text-white">
              <Mail className="h-4 w-4 text-[#F26A1B]" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Email Enquiry
              </p>
              <a
                href={CONTACT_INFO.emailHref}
                className="block truncate font-display text-sm font-bold text-[#0B1F4B] hover:text-[#F26A1B]"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] text-white">
              <MapPin className="h-4 w-4 text-[#F26A1B]" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Bhopal Office
              </p>
              <p className="text-xs font-semibold leading-snug text-[#0B1F4B]">
                {CONTACT_INFO.address}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Us Summary */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.18em] text-[#F26A1B] uppercase">
                About Us
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-3xl text-balance">
                Engineering Precision &amp; Regulatory Approval Expertise
              </h2>
              <div className="mt-3 h-1 w-14 bg-[#F26A1B]" />

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-700">
                <p>{ABOUT_PARAGRAPHS[0]}</p>
                <p>{ABOUT_PARAGRAPHS[1]}</p>
                <p>{ABOUT_PARAGRAPHS[2]}</p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F4B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132E6B]"
                >
                  <span>Read more</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <span className="text-xs font-medium text-slate-500">
                  {CONTACT_INFO.visionLine}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-6 sm:p-8 lg:col-span-5">
              <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                Collaborated With
              </h3>
              <div className="mt-2 h-0.5 w-10 bg-[#F26A1B]" />
              <p className="mt-3 text-sm text-slate-600">
                Delivering technical support through design engineers, planning engineers, and
                quantity surveyors alongside infrastructure leaders:
              </p>
              <ul className="mt-5 divide-y divide-slate-200 border-y border-slate-200 bg-white px-4 rounded-lg">
                {COLLABORATORS.map((partner) => (
                  <li
                    key={partner.name}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-[#0B1F4B]">{partner.name}</span>
                    <span className="shrink-0 text-xs text-slate-500">{partner.shortCode}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="border-t border-slate-200 bg-[#F5F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#F26A1B] uppercase">
                Our Services
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-3xl">
                Five Specialized Engineering &amp; Clearance Verticals
              </h2>
              <div className="mt-3 h-1 w-14 bg-[#F26A1B]" />
            </div>
            <a
              href="/services"
              onClick={(e) => handleNav(e, '/services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F4B] hover:text-[#F26A1B]"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cms.services.map((category, index) => (
              <article
                key={category.id}
                className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md ${
                  index === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <ServiceCategoryIcon icon={category.icon} />
                    <span className="font-display text-xs font-bold tracking-wider text-slate-400 uppercase tabular-nums">
                      Category {category.code}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#0B1F4B]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{category.summary}</p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                    {category.items.slice(0, index === 0 ? 5 : 4).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A1B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {category.items.length} service{category.items.length === 1 ? '' : 's'}
                  </span>
                  <a
                    href={`/services#${category.id}`}
                    onClick={(e) => handleNav(e, `/services#${category.id}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F26A1B] hover:text-[#D9570D]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#F26A1B] uppercase">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-3xl">
              Built for Oil Marketing Companies, Authorities &amp; Contractors
            </h2>
            <div className="mt-3 h-1 w-14 bg-[#F26A1B]" />
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-start rounded-xl border border-slate-200 bg-[#F5F7FA] p-6"
              >
                {item.hasHmelAccent ? (
                  <div className="flex h-14 items-center">
                    <PartnerMark id="hmel" size="lg" />
                  </div>
                ) : (
                  <WhyChooseIcon icon={item.icon} />
                )}
                <h3 className="mt-5 font-display text-base font-bold text-[#0B1F4B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Current Work and Completed Projects Teaser */}
      <section className="border-t border-slate-200 bg-[#F5F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#F26A1B] uppercase">
                Project Track Record
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-3xl">
                Current Work &amp; Completed Projects
              </h2>
              <div className="mt-3 h-1 w-14 bg-[#F26A1B]" />
            </div>

            <a
              href="/projects"
              onClick={(e) => handleNav(e, '/projects')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F4B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E6B]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Current Work */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[#0B1F4B]">
                  Current Work (Ongoing)
                </h3>
                <span className="text-xs font-semibold text-[#F26A1B] tabular-nums">
                  {ongoingProjects.length} Active
                </span>
              </div>
              <div className="mt-2 h-0.5 w-10 bg-[#F26A1B]" />

              <ul className="mt-5 space-y-3">
                {ongoingProjects.map((project) => (
                  <li
                    key={project.id}
                    className="rounded-lg border border-slate-200 bg-[#F5F7FA] p-4"
                  >
                    <p className="font-display text-xs font-bold text-[#F26A1B] tabular-nums">
                      {project.code}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[#0B1F4B]">
                      {project.title}
                    </p>
                    {project.corridor && (
                      <p className="mt-1 text-xs text-slate-600">{project.corridor}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Completed NRO Phase 4 Teaser */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B1F4B]">
                    Completed Projects (Past Experience)
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    NRO Phase 4 assignments delivered across Chhattisgarh, Madhya Pradesh &amp; Uttar Pradesh
                  </p>
                </div>
                <PartnerMark id="jiobp" size="sm" />
              </div>

              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-display text-xs font-bold tracking-wider text-[#0B1F4B] uppercase">
                    NRO Phase 4: 2021 to 2023
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {phase1Projects.map((p) => (
                      <li
                        key={p.id}
                        className="flex items-center justify-between border-b border-slate-100 pb-2"
                      >
                        <span className="font-semibold text-[#0B1F4B] tabular-nums">{p.code}</span>
                        <span className="text-slate-700">{p.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-display text-xs font-bold tracking-wider text-[#0B1F4B] uppercase">
                    NRO Phase 4: 2022 to 2024
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {phase2Projects.map((p) => (
                      <li
                        key={p.id}
                        className="flex items-center justify-between border-b border-slate-100 pb-2"
                      >
                        <span className="font-semibold text-[#0B1F4B] tabular-nums">{p.code}</span>
                        <span className="text-slate-700">{p.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Multi-State Delivery Banner */}
      <section className="bg-[#0B1F4B] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl text-balance">
                {CONTACT_INFO.multiStateBanner}
              </p>
              <div className="mt-3 h-0.5 w-14 bg-[#F26A1B]" />
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div>
                <p className="font-display text-2xl font-extrabold text-[#F26A1B] sm:text-3xl">
                  <AnimatedCounter target={cms.services.length} />
                </p>
                <p className="mt-1 text-xs text-slate-300">Service Verticals</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  <AnimatedCounter target={ongoingProjects.length} />
                </p>
                <p className="mt-1 text-xs text-slate-300">Ongoing Corridors</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  <AnimatedCounter
                    target={cms.projects.filter((p) => p.status === 'completed').length}
                  />
                </p>
                <p className="mt-1 text-xs text-slate-300">Completed NRO Projects</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  <AnimatedCounter target={ASSOCIATED_ORGANISATIONS.length} />
                </p>
                <p className="mt-1 text-xs text-slate-300">Associated Authorities &amp; OMCs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA Band with Contact Form */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-2xl border border-slate-200 bg-[#0B1F4B] p-6 text-white sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
                  Start Your Project
                </p>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl text-balance">
                  {CONTACT_INFO.closingSlogan}
                </h2>
                <div className="mt-3 h-1 w-14 bg-[#F26A1B]" />
                <p className="mt-4 text-base leading-relaxed text-slate-200">
                  {CONTACT_INFO.closingSubline}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#F26A1B]">
                  {CONTACT_INFO.visionLine}
                </p>
              </div>

              <div className="mt-8 space-y-3 border-t border-white/15 pt-6 text-sm text-slate-200">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 font-semibold text-white hover:text-[#F26A1B]"
                >
                  <Phone className="h-4 w-4 text-[#F26A1B]" />
                  <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-3 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#F26A1B]" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A1B]" />
                  <span>{CONTACT_INFO.address}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                services={cms.services}
                compact
                darkSurface
                idPrefix="home-cta"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Associated With Strip above Footer */}
      <AssociatedWithStrip variant="surface" heading="Associated With" />
    </div>
  );
}
