interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/** Logotipo tipográfico de Control360 Empresarial (marca propia). */
export function Logo({ variant = "dark", compact = false, className = "" }: LogoProps) {
  const main = variant === "dark" ? "text-navy-900" : "text-white";
  const sub = variant === "dark" ? "text-ink-soft" : "text-white/60";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Control360 Empresarial">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" className={variant === "dark" ? "fill-navy-900" : "fill-white/10"} />
        <path d="M16 7.5a8.5 8.5 0 1 0 8.5 8.5" fill="none" stroke="#14A89A" strokeWidth="3" strokeLinecap="round" />
        <path d="M16 12v4.2l2.8 2.2" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22.6" cy="9.4" r="2" fill="#14A89A" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`text-[17px] font-semibold tracking-tight ${main}`}>
          Control<span className="text-teal-500">360</span>
        </span>
        {!compact && <span className={`mt-1 text-[9.5px] font-medium uppercase tracking-[0.22em] ${sub}`}>Empresarial</span>}
      </span>
    </span>
  );
}
