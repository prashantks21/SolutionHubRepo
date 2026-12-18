import { ASSOCIATED_ORGANISATIONS } from '../data/defaultContent';

export function PartnerMark({
  id,
  size = 'md',
}: {
  id: 'morth' | 'iocl' | 'bpcl' | 'hpcl' | 'jiobp' | 'nayara' | 'hmel';
  size?: 'sm' | 'md' | 'lg';
}) {
  const heightClass = size === 'sm' ? 'h-8' : size === 'lg' ? 'h-12' : 'h-10';

  switch (id) {
    case 'morth':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`}>
          <svg viewBox="0 0 40 40" className="h-full w-auto shrink-0" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="#F8FAFC" stroke="#0B1F4B" strokeWidth="1.8" />
            <path d="M13 24h14l-1.5-8h-11L13 24z" fill="#0B1F4B" />
            <circle cx="20" cy="12" r="3" fill="#F26A1B" />
            <rect x="11" y="26" width="18" height="3" rx="1.5" fill="#0B1F4B" />
          </svg>
          <div className="text-left leading-tight">
            <div className="font-display text-sm font-extrabold tracking-tight text-[#0B1F4B]">MoRTH</div>
            <div className="text-[10px] font-medium text-slate-600 whitespace-nowrap">Highways Authority</div>
          </div>
        </div>
      );

    case 'iocl':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`}>
          <svg viewBox="0 0 40 40" className="h-full w-auto shrink-0" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="#F37021" />
            <circle cx="20" cy="20" r="13" fill="#FFFFFF" />
            <circle cx="20" cy="20" r="9.5" fill="#003399" />
            <rect x="8" y="18" width="24" height="4" fill="#FFFFFF" />
          </svg>
          <div className="text-left leading-tight">
            <div className="font-display text-sm font-extrabold text-[#003399] whitespace-nowrap">IndianOil</div>
            <div className="text-[10px] font-medium text-slate-600 whitespace-nowrap">IOCL</div>
          </div>
        </div>
      );

    case 'bpcl':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`}>
          <svg viewBox="0 0 40 40" className="h-full w-auto shrink-0" aria-hidden="true">
            <rect x="3" y="4" width="34" height="32" rx="6" fill="#005BAA" />
            <path d="M12 12h16v7c0 6-8 11-8 11s-8-5-8-11v-7z" fill="#FFD100" />
            <circle cx="20" cy="18" r="3" fill="#005BAA" />
          </svg>
          <div className="text-left leading-tight">
            <div className="font-display text-sm font-extrabold text-[#005BAA] whitespace-nowrap">Bharat</div>
            <div className="text-[11px] font-bold text-[#0B1F4B] whitespace-nowrap">Petroleum</div>
          </div>
        </div>
      );

    case 'hpcl':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`}>
          <svg viewBox="0 0 40 40" className="h-full w-auto shrink-0" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="#0B1F4B" />
            <circle cx="20" cy="20" r="14.5" fill="#FFFFFF" />
            <path d="M7 26a14 14 0 0 0 26 0H7z" fill="#D9232A" />
            <text
              x="20"
              y="22"
              textAnchor="middle"
              fontFamily="Outfit, sans-serif"
              fontWeight="800"
              fontSize="12"
              fill="#0B1F4B"
            >
              HP
            </text>
          </svg>
          <div className="text-left leading-tight">
            <div className="font-display text-sm font-extrabold text-[#0B1F4B] whitespace-nowrap">HP</div>
            <div className="text-[10px] font-medium text-slate-600 whitespace-nowrap">HPCL</div>
          </div>
        </div>
      );

    case 'jiobp':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`}>
          <svg viewBox="0 0 44 40" className="h-full w-auto shrink-0" aria-hidden="true">
            <circle cx="14" cy="20" r="12" fill="#008542" />
            <text
              x="14"
              y="24"
              textAnchor="middle"
              fontFamily="Outfit, sans-serif"
              fontWeight="800"
              fontSize="10"
              fill="#FFFFFF"
            >
              Jio
            </text>
            <circle cx="33" cy="20" r="8.5" fill="#78BE20" />
            <circle cx="33" cy="20" r="5" fill="#FFE100" />
            <circle cx="33" cy="20" r="2.2" fill="#FFFFFF" />
          </svg>
          <div className="text-left leading-tight">
            <div className="font-display text-sm font-extrabold text-[#008542] whitespace-nowrap">Jio-bp</div>
            <div className="text-[10px] font-medium text-slate-600 whitespace-nowrap">Mobility</div>
          </div>
        </div>
      );

    case 'nayara':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`}>
          <svg viewBox="0 0 40 40" className="h-full w-auto shrink-0" aria-hidden="true">
            <path d="M6 27c5-11 11-16 18-16 5 0 9 3 10 7-4-2-9-1-13 2-5 4-9 8-15 7z" fill="#003D7A" />
            <path d="M12 30c6-7 13-10 22-8-6 5-14 9-22 8z" fill="#0EA5E9" />
          </svg>
          <div className="text-left leading-tight">
            <div className="font-display text-sm font-extrabold tracking-wide text-[#003D7A] whitespace-nowrap">
              NAYARA
            </div>
            <div className="text-[9px] font-bold tracking-[0.18em] text-slate-600 whitespace-nowrap">
              ENERGY
            </div>
          </div>
        </div>
      );

    case 'hmel':
      // Yellow-green accent is strictly scoped inside the HMEL emblem per brand specification
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`}>
          <svg viewBox="0 0 40 40" className="h-full w-auto shrink-0" aria-hidden="true">
            <path d="M20 6c3.5 5 5 9.5 0 14-5-4.5-3.5-9 0-14z" fill="#84BD00" />
            <path d="M8 19c6-2 10-0.5 12 4.5-5.5 2-9.5 0.5-12-4.5z" fill="#A4D233" />
            <path d="M32 19c-6-2-10-0.5-12 4.5 5.5 2 9.5 0.5 12-4.5z" fill="#007A33" />
            <path d="M20 22v12" stroke="#007A33" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <div className="text-left leading-tight">
            <div className="font-display text-sm font-extrabold tracking-wide text-[#0B1F4B] whitespace-nowrap">
              HMEL
            </div>
            <div className="text-[10px] font-medium text-slate-600 whitespace-nowrap">Energy Ltd</div>
          </div>
        </div>
      );
  }
}

export function AssociatedWithStrip({
  variant = 'surface',
  heading = 'Associated With',
}: {
  variant?: 'surface' | 'hero';
  heading?: string;
}) {
  const isHero = variant === 'hero';

  return (
    <section
      aria-label={heading}
      className={
        isHero
          ? 'border-t border-slate-200/80 bg-white/95 backdrop-blur-sm'
          : 'border-y border-slate-200 bg-[#F5F7FA]'
      }
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-[#0B1F4B] uppercase">
              {heading}
            </p>
            <div className="mt-1 h-0.5 w-10 bg-[#F26A1B]" />
          </div>

          {/* Desktop & Tablet clean grid */}
          <div className="hidden md:grid md:flex-1 md:grid-cols-4 lg:grid-cols-7 md:items-center md:gap-3">
            {ASSOCIATED_ORGANISATIONS.map((org) => (
              <div
                key={org.id}
                title={org.name}
                className="group flex min-w-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200/80 bg-white px-2.5 py-2.5 grayscale opacity-80 transition-all duration-200 hover:grayscale-0 hover:opacity-100 hover:border-[#0B1F4B]/30 hover:shadow-xs"
              >
                <PartnerMark id={org.id} size="sm" />
              </div>
            ))}
          </div>

          {/* Mobile smooth marquee */}
          <div className="relative overflow-hidden md:hidden">
            <div className="flex w-max gap-3 animate-partner-marquee">
              {[...ASSOCIATED_ORGANISATIONS, ...ASSOCIATED_ORGANISATIONS].map((org, idx) => (
                <div
                  key={`${org.id}-${idx}`}
                  className="flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 grayscale opacity-85 hover:grayscale-0 hover:opacity-100"
                >
                  <PartnerMark id={org.id} size="sm" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
