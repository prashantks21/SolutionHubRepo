import { useState } from 'react';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/defaultContent';
import { BrandLogo } from './BrandLogo';

export interface NavItem {
  label: string;
  path: string;
}

export const SITE_NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Why Choose Us', path: '/why-choose-us' },
  { label: 'Contact', path: '/contact' },
];

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-4 sm:h-20 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26A1B]"
          aria-label="Solution Hub Consulting Home"
        >
          <BrandLogo variant="default" />
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {SITE_NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/' ? currentPath === '/' : currentPath.startsWith(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26A1B] ${
                  isActive ? 'text-[#0B1F4B]' : 'text-slate-600 hover:text-[#0B1F4B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#F26A1B]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#F26A1B] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#D9570D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F4B]"
          >
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B1F4B] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26A1B] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl space-y-1 px-4 py-4">
            {SITE_NAV_ITEMS.map((item) => {
              const isActive =
                item.path === '/' ? currentPath === '/' : currentPath.startsWith(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-[#0B1F4B] text-white'
                      : 'text-[#0B1F4B] hover:bg-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#F26A1B]" />}
                </a>
              );
            })}

            <div className="pt-3">
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#F26A1B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#D9570D]"
              >
                Get a Quote / Enquire Now
              </a>
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-[#0B1F4B]"
              >
                <Phone className="h-4 w-4 text-[#F26A1B]" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-2.5 font-medium text-[#0B1F4B]"
              >
                <Mail className="h-4 w-4 text-[#F26A1B]" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A1B]" />
                <span>{CONTACT_INFO.address}</span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
