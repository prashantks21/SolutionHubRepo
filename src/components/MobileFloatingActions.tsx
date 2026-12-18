import { useEffect, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/defaultContent';

export function MobileFloatingActions() {
  return (
    <div
      className="fixed right-3 bottom-3 z-30 flex items-center gap-2 md:hidden"
      aria-label="Quick Contact Actions"
    >
      <a
        href={CONTACT_INFO.phoneHref}
        aria-label={`Call ${CONTACT_INFO.phoneDisplay}`}
        className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#0B1F4B] px-3.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/20"
      >
        <Phone className="h-4 w-4 text-[#F26A1B]" />
        <span>Call</span>
      </a>
      <a
        href={CONTACT_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#F26A1B] px-3.5 text-xs font-semibold text-white shadow-lg"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

export function CookieNotice({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('shc_cookie_notice_ack');
      if (!saved) {
        setDismissed(false);
      }
    } catch {
      setDismissed(false);
    }
  }, []);

  if (dismissed) return null;

  const accept = () => {
    try {
      window.localStorage.setItem('shc_cookie_notice_ack', '1');
    } catch {
      // ignore storage errors
    }
    setDismissed(true);
  };

  return (
    <aside
      aria-label="Cookie Notice"
      className="border-t border-slate-200 bg-[#F5F7FA]"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-3 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-xs leading-relaxed text-slate-600">
          We use essential cookies and basic analytics to measure enquiries and site performance.{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="font-semibold text-[#0B1F4B] underline underline-offset-2"
          >
            Privacy Policy
          </a>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={accept}
            className="rounded-lg bg-[#0B1F4B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#132E6B]"
          >
            Acknowledge
          </button>
          <button
            type="button"
            onClick={accept}
            aria-label="Close cookie notice"
            className="rounded p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
