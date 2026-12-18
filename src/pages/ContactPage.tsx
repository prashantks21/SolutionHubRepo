import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { CONTACT_INFO } from '../data/defaultContent';
import type { ServiceCategory } from '../types/site';

interface ContactPageProps {
  services: ServiceCategory[];
  initialService?: string;
}

export function ContactPage({ services, initialService }: ContactPageProps) {
  return (
    <div>
      <section className="bg-[#0B1F4B] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
            Get In Touch
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Contact Solution Hub Consulting
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#F26A1B]" />
          <p className="mt-4 max-w-2xl text-base text-slate-200">
            {CONTACT_INFO.closingSubline} Share your site location, highway chainage, or NOC
            requirements and our team will respond promptly.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Form Column */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-display text-xl font-extrabold text-[#0B1F4B]">
                Request a Proposal / NOC Consultation
              </h2>
              <div className="mt-2 h-0.5 w-12 bg-[#F26A1B]" />
              <p className="mt-3 mb-6 text-sm text-slate-600">
                Fields marked with * are required. You may attach site drawings or layout documents
                in PDF, DWG, or JPG format (max 10 MB).
              </p>

              <ContactForm
                services={services}
                initialService={initialService}
                idPrefix="contact-page"
              />
            </div>

            {/* Direct Contact & Bhopal Map Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
                <h2 className="font-display text-xl font-extrabold text-[#0B1F4B]">
                  Office &amp; Direct Channels
                </h2>
                <div className="mt-2 h-0.5 w-12 bg-[#F26A1B]" />

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] text-white">
                      <Phone className="h-4 w-4 text-[#F26A1B]" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">Phone</p>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="mt-0.5 block font-display text-base font-bold text-[#0B1F4B] tabular-nums hover:text-[#F26A1B]"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] text-white">
                      <MessageCircle className="h-4 w-4 text-[#F26A1B]" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">WhatsApp</p>
                      <a
                        href={CONTACT_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-[#F26A1B] hover:underline"
                      >
                        <span>Message on WhatsApp</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] text-white">
                      <Mail className="h-4 w-4 text-[#F26A1B]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500 uppercase">Email</p>
                      <a
                        href={CONTACT_INFO.emailHref}
                        className="mt-0.5 block break-all font-display text-sm font-bold text-[#0B1F4B] hover:text-[#F26A1B]"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] text-white">
                      <MapPin className="h-4 w-4 text-[#F26A1B]" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">Address</p>
                      <p className="mt-0.5 leading-relaxed font-medium text-[#0B1F4B]">
                        {CONTACT_INFO.address}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
                  <span className="font-display text-sm font-bold text-[#0B1F4B]">
                    Bhopal Office Location Map
                  </span>
                  <a
                    href={CONTACT_INFO.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#F26A1B] hover:underline"
                  >
                    <span>Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div className="aspect-[4/3] w-full bg-slate-100">
                  <iframe
                    title="Solution Hub Consulting Bhopal Office Map"
                    src={CONTACT_INFO.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
