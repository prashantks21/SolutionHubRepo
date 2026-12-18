import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Clock,
  Compass,
  DraftingCompass,
  FileCheck2,
  Handshake,
  Network,
  Shield,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { ServiceIconKey, WhyChooseItem } from '../types/site';

export function ServiceCategoryIcon({ icon }: { icon: ServiceIconKey }) {
  const iconProps = { className: 'h-6 w-6 text-white', strokeWidth: 1.8 };
  return (
    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] shadow-xs">
      {icon === 'shield-check' && <ShieldCheck {...iconProps} />}
      {icon === 'compass' && <Compass {...iconProps} />}
      {icon === 'drafting-compass' && <DraftingCompass {...iconProps} />}
      {icon === 'building-2' && <Building2 {...iconProps} />}
      {icon === 'network' && <Network {...iconProps} />}
    </span>
  );
}

export function WhyChooseIcon({ icon }: { icon: WhyChooseItem['icon'] }) {
  const iconProps = { className: 'h-6 w-6 text-white', strokeWidth: 1.8 };
  return (
    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] ring-4 ring-[#0B1F4B]/10">
      {icon === 'users' && <Users {...iconProps} />}
      {icon === 'clock' && <Clock {...iconProps} />}
      {icon === 'shield' && <Shield {...iconProps} />}
      {icon === 'file-check' && <FileCheck2 {...iconProps} />}
      {icon === 'handshake' && <Handshake {...iconProps} />}
    </span>
  );
}

export function AnimatedCounter({
  target,
  suffix = '',
}: {
  target: number;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(target);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setDisplay(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        const duration = 550;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * target));
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            setDisplay(target);
          }
        };

        setDisplay(0);
        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
