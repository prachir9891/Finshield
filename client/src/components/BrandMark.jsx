import { useId } from "react";

export function KeyholeIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="11" fill="#ffffff" fillOpacity="0.14" />
      <path
        d="M12 6.2a3.1 3.1 0 0 0-1.6 5.75L9.5 17.5h5l-.9-5.55A3.1 3.1 0 0 0 12 6.2Z"
        fill="#fbbf24"
      />
    </svg>
  );
}

export function BrandLogo({ darkText = true, compact = false, size = "md" }) {
  const uid = useId();
  const shieldId = `fsShield-${uid}`;
  const keyId = `fsKey-${uid}`;

  const isLarge = size === "lg" && !compact;
  const iconSize = compact ? "w-8 h-8" : isLarge ? "w-14 h-14 sm:w-16 sm:h-16" : "w-10 h-10";
  const titleSize = compact
    ? "text-lg"
    : isLarge
    ? "text-[28px] sm:text-[34px]"
    : "text-[22px]";
  const subSize = isLarge
    ? "text-xs tracking-[0.24em] mt-0.5"
    : "text-[10px] tracking-[0.2em]";

  return (
    <div className={`inline-flex items-center select-none ${isLarge ? "gap-3.5" : "gap-2.5"}`}>
      <svg viewBox="0 0 44 44" className={iconSize} aria-hidden="true">
        <defs>
          <linearGradient id={shieldId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={keyId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <path
          d="M22 3 38 9.2v12.3c0 9.6-6.8 17.3-16 19.5C12.8 38.8 6 31.1 6 21.5V9.2L22 3Z"
          fill={`url(#${shieldId})`}
        />
        <path
          d="M22 6.2 34.8 11.2v10.1c0 7.7-5.4 14-12.8 16-7.4-2-12.8-8.3-12.8-16V11.2L22 6.2Z"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
        <circle cx="22" cy="18.5" r="4.2" fill={`url(#${keyId})`} />
        <path d="M19.8 21.6h4.4l1.1 7.6h-6.6l1.1-7.6Z" fill={`url(#${keyId})`} />
      </svg>
      <div className="leading-none">
        <span
          className={`block font-extrabold tracking-tight ${titleSize} ${
            darkText ? "text-navy" : "text-white"
          }`}
        >
          FIN<span className="text-royal">SHIELD</span>
        </span>
        <span
          className={`block font-bold uppercase ${subSize} ${
            darkText ? "text-royal/85" : "text-sky-300"
          }`}
        >
          Key Locker
        </span>
      </div>
    </div>
  );
}

export function HeaderSweep({ className = "" }) {
  const uid = useId();
  const indigoId = `sweepIndigo-${uid}`;
  const amberId = `sweepAmber-${uid}`;

  return (
    <svg
      viewBox="0 0 112 92"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={indigoId} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#38bdf8" />
          <stop offset="0.55" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#312e81" />
        </linearGradient>
        <linearGradient id={amberId} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#ea580c" />
          <stop offset="0.5" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#fde68a" />
        </linearGradient>
      </defs>
      <path fill={`url(#${amberId})`} d="M0 0H110C94 48 54 84 0 92Z" />
      <path fill={`url(#${indigoId})`} d="M0 0H92C78 44 46 78 0 92Z" />
      <path fill="#fff" d="M0 0H78C66 42 38 74 0 92Z" />
    </svg>
  );
}
