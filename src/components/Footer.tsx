import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/defaultContent';
import { BrandLogo } from './BrandLogo';
import { SITE_NAV_ITEMS } from './Header';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0B1F4B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 font-display text-lg font-bold text-white">
              {CONTACT_INFO.closingSlogan}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
              {CONTACT_INFO.closingSubline}
            </p>
            <p className="mt-2 text-sm font-semibold text-[#F26A1B]">
              {CONTACT_INFO.visionLine}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-[#F26A1B]" />
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {SITE_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="inline-block transition-colors hover:text-[#F26A1B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Contact Us
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-[#F26A1B]" />
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F26A1B]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="font-semibold tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F26A1B]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span>WhatsApp Enquiry (+91 {CONTACT_INFO.phoneDisplay})</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F26A1B]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="break-all">{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F26A1B]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="leading-relaxed">{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {CONTACT_INFO.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacy-policy"
              onClick={(e) => handleLink(e, '/privacy-policy')}
              className="hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-white"
            >
              Terms of Service
            </a>
            <a href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
