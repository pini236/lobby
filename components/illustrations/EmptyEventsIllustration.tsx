interface EmptyEventsIllustrationProps {
  className?: string
}

export function EmptyEventsIllustration({ className }: EmptyEventsIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Clipboard body */}
      <rect x="20" y="24" width="80" height="90" rx="8" fill="#334155" opacity="0.85" />

      {/* Clipboard clip top */}
      <rect x="42" y="16" width="36" height="18" rx="5" fill="#475569" opacity="0.9" />
      <rect x="48" y="20" width="24" height="10" rx="3" fill="#1e293b" opacity="0.8" />

      {/* Empty line rows */}
      <rect x="32" y="50" width="56" height="6" rx="3" fill="#475569" opacity="0.35" />
      <rect x="32" y="64" width="44" height="6" rx="3" fill="#475569" opacity="0.25" />
      <rect x="32" y="78" width="50" height="6" rx="3" fill="#475569" opacity="0.2" />
      <rect x="32" y="92" width="36" height="6" rx="3" fill="#475569" opacity="0.15" />

      {/* Check circle (empty / unfilled) */}
      <circle
        cx="60"
        cy="75"
        r="22"
        stroke="#6366f1"
        strokeWidth="2"
        strokeDasharray="5 3"
        opacity="0.45"
        fill="none"
      />

      {/* Plus / add icon in center */}
      <line
        x1="60"
        y1="66"
        x2="60"
        y2="84"
        stroke="#6366f1"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <line
        x1="51"
        y1="75"
        x2="69"
        y2="75"
        stroke="#6366f1"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* Corner fold */}
      <path
        d="M84 24 L100 40 L84 40 Z"
        fill="#475569"
        opacity="0.4"
      />
      <path
        d="M84 24 L100 40"
        stroke="#334155"
        strokeWidth="1"
        opacity="0.6"
      />

      {/* Small decorative dots */}
      <circle cx="27" cy="50" r="2.5" fill="#6366f1" opacity="0.4" />
      <circle cx="27" cy="64" r="2.5" fill="#6366f1" opacity="0.3" />
      <circle cx="27" cy="78" r="2.5" fill="#6366f1" opacity="0.25" />
      <circle cx="27" cy="92" r="2.5" fill="#6366f1" opacity="0.2" />
    </svg>
  )
}
