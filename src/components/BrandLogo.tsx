interface BrandLogoProps {
  variant?: 'default' | 'compact' | 'light';
  className?: string;
}

const EXACT_LOGO_SRC = '/assets/aistudio/image_12fec223.png';

export function BrandLogo({ variant = 'default', className = '' }: BrandLogoProps) {
  if (variant === 'light') {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-xs shrink-0 ${className}`}
      >
        <img
          src={EXACT_LOGO_SRC}
          alt="Solution Hub Consulting"
          referrerPolicy="no-referrer"
          className="h-16 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src={EXACT_LOGO_SRC}
        alt="Solution Hub Consulting"
        referrerPolicy="no-referrer"
        className={
          variant === 'compact'
            ? 'h-12 w-auto object-contain mix-blend-multiply'
            : 'h-14 w-auto object-contain mix-blend-multiply sm:h-16'
        }
      />
    </span>
  );
}
