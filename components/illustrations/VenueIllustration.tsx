interface VenueIllustrationProps {
  className?: string
}

export function VenueIllustration({ className }: VenueIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sky gradient backdrop */}
      <rect x="0" y="80" width="200" height="120" rx="0" fill="#1e1b4b" opacity="0.3" />

      {/* Ground */}
      <rect x="0" y="168" width="200" height="32" rx="0" fill="#334155" opacity="0.5" />

      {/* Main building body */}
      <rect x="40" y="90" width="120" height="80" rx="4" fill="#4f46e5" opacity="0.7" />

      {/* Roof / pediment */}
      <polygon points="30,90 100,50 170,90" fill="#6366f1" opacity="0.9" />

      {/* Roof highlight */}
      <polygon points="50,90 100,58 150,90" fill="#818cf8" opacity="0.3" />

      {/* Columns */}
      <rect x="55" y="100" width="10" height="70" rx="2" fill="#c7d2fe" opacity="0.25" />
      <rect x="78" y="100" width="10" height="70" rx="2" fill="#c7d2fe" opacity="0.25" />
      <rect x="112" y="100" width="10" height="70" rx="2" fill="#c7d2fe" opacity="0.25" />
      <rect x="135" y="100" width="10" height="70" rx="2" fill="#c7d2fe" opacity="0.25" />

      {/* Main entrance */}
      <rect x="82" y="130" width="36" height="40" rx="3" fill="#1e1b4b" opacity="0.8" />
      <rect x="84" y="132" width="32" height="38" rx="2" fill="#312e81" opacity="0.6" />

      {/* Door arch */}
      <path d="M82 140 Q100 125 118 140" fill="#6366f1" opacity="0.5" />

      {/* Windows - left wing */}
      <rect x="50" y="108" width="18" height="14" rx="2" fill="#818cf8" opacity="0.4" />
      <rect x="50" y="128" width="18" height="14" rx="2" fill="#818cf8" opacity="0.3" />

      {/* Windows - right wing */}
      <rect x="132" y="108" width="18" height="14" rx="2" fill="#818cf8" opacity="0.4" />
      <rect x="132" y="128" width="18" height="14" rx="2" fill="#818cf8" opacity="0.3" />

      {/* Window glow */}
      <rect x="51" y="109" width="16" height="12" rx="1" fill="#fbbf24" opacity="0.2" />
      <rect x="133" y="109" width="16" height="12" rx="1" fill="#fbbf24" opacity="0.2" />

      {/* Lights on roofline */}
      <circle cx="55" cy="91" r="3" fill="#fbbf24" opacity="0.8" />
      <circle cx="75" cy="80" r="3" fill="#fbbf24" opacity="0.7" />
      <circle cx="100" cy="72" r="4" fill="#fbbf24" opacity="0.9" />
      <circle cx="125" cy="80" r="3" fill="#fbbf24" opacity="0.7" />
      <circle cx="145" cy="91" r="3" fill="#fbbf24" opacity="0.8" />

      {/* Stars */}
      <circle cx="20" cy="30" r="1.5" fill="#c7d2fe" opacity="0.7" />
      <circle cx="45" cy="15" r="1" fill="#c7d2fe" opacity="0.5" />
      <circle cx="80" cy="20" r="1.5" fill="#c7d2fe" opacity="0.6" />
      <circle cx="140" cy="12" r="1" fill="#c7d2fe" opacity="0.5" />
      <circle cx="170" cy="25" r="1.5" fill="#c7d2fe" opacity="0.6" />
      <circle cx="185" cy="10" r="1" fill="#c7d2fe" opacity="0.4" />

      {/* Moon */}
      <circle cx="165" cy="35" r="10" fill="#c7d2fe" opacity="0.15" />
      <circle cx="169" cy="32" r="8" fill="#1e1b4b" opacity="0.6" />

      {/* Path to entrance */}
      <rect x="88" y="168" width="24" height="8" rx="0" fill="#475569" opacity="0.4" />

      {/* Bushes */}
      <ellipse cx="55" cy="168" rx="14" ry="8" fill="#166534" opacity="0.5" />
      <ellipse cx="145" cy="168" rx="14" ry="8" fill="#166534" opacity="0.5" />
      <ellipse cx="40" cy="170" rx="10" ry="6" fill="#15803d" opacity="0.4" />
      <ellipse cx="160" cy="170" rx="10" ry="6" fill="#15803d" opacity="0.4" />
    </svg>
  )
}
