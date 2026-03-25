interface WaiterIllustrationProps {
  className?: string
}

export function WaiterIllustration({ className }: WaiterIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Tray (top) */}
      <ellipse cx="120" cy="52" rx="48" ry="8" fill="#6366f1" opacity="0.9" />
      <ellipse cx="120" cy="50" rx="48" ry="8" fill="#818cf8" opacity="0.8" />

      {/* Glasses on tray */}
      <rect x="100" y="36" width="10" height="14" rx="2" fill="#4f46e5" opacity="0.7" />
      <rect x="116" y="34" width="10" height="16" rx="2" fill="#4f46e5" opacity="0.7" />
      <rect x="132" y="37" width="10" height="13" rx="2" fill="#4f46e5" opacity="0.7" />

      {/* Right arm raising tray */}
      <path
        d="M100 100 Q108 80 120 62"
        stroke="#94a3b8"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />

      {/* Body */}
      <rect x="75" y="100" width="50" height="55" rx="10" fill="#6366f1" opacity="0.85" />

      {/* Bow tie */}
      <polygon points="95,108 100,113 95,118" fill="#818cf8" />
      <polygon points="105,108 100,113 105,118" fill="#818cf8" />
      <circle cx="100" cy="113" r="3" fill="#c7d2fe" />

      {/* White shirt front */}
      <rect x="92" y="100" width="16" height="40" rx="4" fill="#e0e7ff" opacity="0.15" />

      {/* Left arm down */}
      <path
        d="M80 110 Q68 125 72 142"
        stroke="#94a3b8"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />

      {/* Head */}
      <circle cx="100" cy="80" r="22" fill="#94a3b8" opacity="0.85" />

      {/* Face - eyes */}
      <circle cx="93" cy="78" r="3" fill="#1e1b4b" />
      <circle cx="107" cy="78" r="3" fill="#1e1b4b" />
      <circle cx="94" cy="77" r="1" fill="white" opacity="0.6" />
      <circle cx="108" cy="77" r="1" fill="white" opacity="0.6" />

      {/* Smile */}
      <path
        d="M93 87 Q100 93 107 87"
        stroke="#475569"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Hair / hat */}
      <ellipse cx="100" cy="60" rx="22" ry="6" fill="#475569" />
      <rect x="84" y="46" width="32" height="16" rx="3" fill="#334155" />

      {/* Legs */}
      <rect x="82" y="152" width="14" height="30" rx="6" fill="#475569" />
      <rect x="104" y="152" width="14" height="30" rx="6" fill="#475569" />

      {/* Shoes */}
      <ellipse cx="89" cy="182" rx="11" ry="5" fill="#334155" />
      <ellipse cx="111" cy="182" rx="11" ry="5" fill="#334155" />

      {/* Sparkles */}
      <circle cx="160" cy="40" r="3" fill="#818cf8" opacity="0.6" />
      <circle cx="170" cy="60" r="2" fill="#c7d2fe" opacity="0.5" />
      <circle cx="155" cy="70" r="1.5" fill="#6366f1" opacity="0.7" />
      <circle cx="40" cy="90" r="2" fill="#818cf8" opacity="0.4" />
      <circle cx="50" cy="110" r="1.5" fill="#c7d2fe" opacity="0.4" />
    </svg>
  )
}
